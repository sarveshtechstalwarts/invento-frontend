import React from 'react';
import { useReportsMetrics } from '../hooks/useReportsMetrics';
import ReportsView from '../components/Reports/ReportsView';

const ReportsContainer = () => {
    const {
        products,
        orders,
        categoryData,
        orderTrendData,
        monthlyTrend,
        topProducts,
        totalStockValue,
        totalRevenue,
        avgOrderValue,
        uniqueCustomers
    } = useReportsMetrics();

    return (
        <ReportsView
            products={products}
            orders={orders}
            categoryData={categoryData}
            orderTrendData={orderTrendData}
            monthlyTrend={monthlyTrend}
            topProducts={topProducts}
            totalStockValue={totalStockValue}
            totalRevenue={totalRevenue}
            avgOrderValue={avgOrderValue}
            uniqueCustomers={uniqueCustomers}
        />
    );
};

export default ReportsContainer;
