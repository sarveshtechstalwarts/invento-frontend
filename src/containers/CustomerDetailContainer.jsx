import React from 'react';
import { useParams } from 'react-router-dom';
import { useGetOrdersByCustomerQuery } from '../slices/ordersApiSlice';
import CustomerDetailView from '../components/Customers/CustomerDetailView';

const CustomerDetailContainer = () => {
    const { customerName } = useParams();
    const decodedName = decodeURIComponent(customerName);

    const { data: orders = [], isLoading } = useGetOrdersByCustomerQuery(decodedName);

    return (
        <CustomerDetailView
            customerName={decodedName}
            orders={orders}
            isLoading={isLoading}
        />
    );
};

export default CustomerDetailContainer;
