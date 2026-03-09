import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGetProductsQuery } from '../slices/inventoryApiSlice';
import { useGetOrdersQuery, useCreateOrderMutation } from '../slices/ordersApiSlice';
import { useForm, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import orderSchema from '../validations/orderSchema';
import OrdersView from '../components/Orders/OrdersView';
import { extractErrorMessage } from '../utils/apiError';

const OrdersContainer = () => {
    const navigate = useNavigate();
    const { data: orders = [], isLoading: isLoadingOrders } = useGetOrdersQuery();
    const { data: products = [] } = useGetProductsQuery();
    const [createOrder, { isLoading: isCreating }] = useCreateOrderMutation();
    const [searchTerm, setSearchTerm] = useState('');
    const [createOpen, setCreateOpen] = useState(false);

    const {
        control,
        handleSubmit,
        reset,
        setError,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(orderSchema),
        defaultValues: {
            customerName: '',
            items: [{ productId: '', quantity: 1 }],
        },
    });

    const { fields, append, remove } = useFieldArray({ control, name: 'items' });

    const handleCreateOpen = () => setCreateOpen(true);
    const handleCreateClose = () => {
        setCreateOpen(false);
        reset();
    };

    const onSubmit = async (data) => {
        const totalAmount = data.items.reduce((acc, item) => {
            const product = products.find(p => p.id === parseInt(item.productId));
            return acc + (product ? product.price * item.quantity : 0);
        }, 0);

        const newOrder = {
            ...data,
            totalAmount,
            status: 'Created',
            items: data.items.map(item => ({
                ...item,
                priceAtPurchase: products.find(p => p.id === parseInt(item.productId))?.price || 0,
            })),
        };

        try {
            await createOrder(newOrder).unwrap();
            handleCreateClose();
        } catch (err) {
            // Surface backend error message in the form
            const message = extractErrorMessage(err, 'Failed to create order. Please try again.');
            setError('root.serverError', { message });
        }
    };

    const filteredOrders = orders.filter(order =>
        order.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.id?.toString().includes(searchTerm)
    );

    return (
        <OrdersView
            orders={orders}
            filteredOrders={filteredOrders}
            products={products}
            isLoadingOrders={isLoadingOrders}
            isCreating={isCreating}
            createOpen={createOpen}
            searchTerm={searchTerm}
            control={control}
            errors={errors}
            fields={fields}
            handleSubmit={handleSubmit}
            onSearchChange={(e) => setSearchTerm(e.target.value)}
            onCreateOpen={handleCreateOpen}
            onCreateClose={handleCreateClose}
            onSubmit={onSubmit}
            onAppendItem={() => append({ productId: '', quantity: 1 })}
            onRemoveItem={remove}
            onNavigateToDetail={(id) => navigate(`/orders/${id}`)}
        />
    );
};

export default OrdersContainer;
