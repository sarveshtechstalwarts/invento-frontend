import { useMemo } from 'react';
import { useGetProductsQuery } from '../slices/inventoryApiSlice';
import { useGetOrdersQuery } from '../slices/ordersApiSlice';

/**
 * Custom hook to encapsulate the logic for deriving dashboard statistics and trends.
 * Separates data aggregation logic from UI containers.
 *
 * @returns {Object} dashboard metrics including totals, trend data, and raw orders.
 */
export const useDashboardMetrics = () => {
    const { data: products = [], isLoading: isLoadingProducts } = useGetProductsQuery();
    const { data: orders = [], isLoading: isLoadingOrders } = useGetOrdersQuery();

    const metrics = useMemo(() => {
        const totalStock = products.reduce((acc, curr) => acc + (curr.stockLevel || 0), 0);
        const lowStockItems = products.filter(p => p.stockLevel < 20).length;
        const totalRevenue = orders.reduce((acc, curr) => acc + parseFloat(curr.totalAmount || 0), 0);

        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        let revenueTrendData = days.map(day => ({ name: day, revenue: 0 }));

        orders.forEach(order => {
            const date = new Date(order.createdAt);
            const dayName = days[date.getDay()];
            const entry = revenueTrendData.find(d => d.name === dayName);
            if (entry) {
                entry.revenue += parseFloat(order.totalAmount || 0);
            }
        });

        // Use mock data if there are less than 5 orders to keep the chart looking populated during demo/early days
        if (orders.length < 5) {
            revenueTrendData = [
                { name: 'Mon', revenue: 2400 },
                { name: 'Tue', revenue: 3398 },
                { name: 'Wed', revenue: 9800 },
                { name: 'Thu', revenue: 3908 },
                { name: 'Fri', revenue: 4800 },
                { name: 'Sat', revenue: 6800 },
                { name: 'Sun', revenue: 8300 },
            ];
        }

        return {
            totalStock,
            lowStockItems,
            totalRevenue,
            ordersCount: orders.length,
            revenueTrendData
        };
    }, [products, orders]);

    return {
        ...metrics,
        orders,
        isLoading: isLoadingProducts || isLoadingOrders
    };
};
