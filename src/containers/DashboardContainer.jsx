import React from 'react';
import { useDashboardMetrics } from '../hooks/useDashboardMetrics';
import DashboardView from '../components/Dashboard/DashboardView';

const DashboardContainer = () => {
    const {
        totalRevenue,
        totalStock,
        lowStockItems,
        ordersCount,
        revenueTrendData,
        orders
    } = useDashboardMetrics();

    return (
        <DashboardView
            totalRevenue={totalRevenue}
            totalStock={totalStock}
            lowStockItems={lowStockItems}
            ordersCount={orders.length}
            orders={orders}
            revenueTrendData={revenueTrendData}
        />
    );
};

export default DashboardContainer;
