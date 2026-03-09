import { useMemo } from 'react';
import { useGetProductsQuery } from '../slices/inventoryApiSlice';
import { useGetOrdersQuery, useGetReportsSummaryQuery } from '../slices/ordersApiSlice';

/**
 * Custom hook to encapsulate the logic for deriving reporting data arrays.
 * Extracts heavy computation from the ReportsContainer, making it testable and modular.
 *
 * @returns {Object} Extracted data sets including category stock chart, revenue trends, and scalar totals.
 */
export const useReportsMetrics = () => {
    const { data: products = [], isLoading: isProductsLoading } = useGetProductsQuery();
    const { data: orders = [], isLoading: isOrdersLoading } = useGetOrdersQuery();
    const { data: summary = { monthlyTrend: [], topProducts: [] }, isLoading: isSummaryLoading } = useGetReportsSummaryQuery();

    const categoryData = useMemo(() => {
        const stockMap = {};
        products.forEach(p => {
            const cat = p.category || 'Other';
            stockMap[cat] = (stockMap[cat] || 0) + (parseFloat(p.price || 0) * parseInt(p.stockLevel || 0));
        });
        return Object.entries(stockMap).map(([name, value]) => ({ name, value }));
    }, [products]);

    const orderTrendData = useMemo(() => {
        const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
        const counts = Array(7).fill(0).map((_, i) => ({
            name: days[i],
            orders: 0,
            revenue: 0
        }));

        orders.forEach(order => {
            const date = new Date(order.createdAt);
            const dayIdx = date.getDay();
            counts[dayIdx].orders += 1;
            counts[dayIdx].revenue += parseFloat(order.totalAmount || 0);
        });

        return counts;
    }, [orders]);

    const metrics = useMemo(() => {
        const totalStockValue = products.reduce((acc, p) => acc + (parseFloat(p.price || 0) * parseInt(p.stockLevel || 0)), 0);
        const totalRevenue = orders.reduce((acc, o) => acc + parseFloat(o.totalAmount || 0), 0);
        const avgOrderValue = totalRevenue / (orders.length || 1);
        const uniqueCustomers = new Set(orders.map(o => o.customerName)).size;

        return {
            totalStockValue,
            totalRevenue,
            avgOrderValue,
            uniqueCustomers
        };
    }, [products, orders]);

    return {
        ...metrics,
        categoryData,
        orderTrendData,
        monthlyTrend: summary.monthlyTrend,
        topProducts: summary.topProducts,
        products,
        orders,
        isLoading: isProductsLoading || isOrdersLoading || isSummaryLoading
    };
};
