import { useMemo } from 'react';
import { useGetOrdersQuery } from '../slices/ordersApiSlice';

/**
 * Custom hook to derive Customer entities from the Orders list.
 * Separates heavy business logic/transformations from the container component.
 *
 * @returns {{ customers: Array, isLoading: boolean, error: Object }}
 */
export const useCustomers = () => {
    const { data: orders = [], isLoading, error } = useGetOrdersQuery();

    const customers = useMemo(() => {
        const customerMap = new Map();

        orders.forEach(order => {
            const name = order.customerName?.trim() || 'Anonymous Entity';

            if (!customerMap.has(name)) {
                customerMap.set(name, {
                    id: name.toLowerCase().replace(/\s+/g, '-'),
                    name: name,
                    orderCount: 0,
                    totalSpent: 0,
                    firstOrderDate: order.createdAt,
                    lastOrderDate: order.createdAt,
                    avgOrderValue: 0,
                    status: 'Active'
                });
            }

            const customer = customerMap.get(name);
            customer.orderCount += 1;
            customer.totalSpent += parseFloat(order.totalAmount || 0);

            const orderDate = new Date(order.createdAt);
            if (orderDate > new Date(customer.lastOrderDate)) {
                customer.lastOrderDate = order.createdAt;
            }
            if (orderDate < new Date(customer.firstOrderDate)) {
                customer.firstOrderDate = order.createdAt;
            }
        });

        return Array.from(customerMap.values()).map(c => ({
            ...c,
            avgOrderValue: c.totalSpent / c.orderCount
        }));
    }, [orders]);

    return { customers, isLoading, error };
};
