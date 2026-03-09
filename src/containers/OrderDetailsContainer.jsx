import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetOrderDetailsQuery, useUpdateOrderStatusMutation } from '../slices/ordersApiSlice';
import OrderDetailsView from '../components/OrderDetails/OrderDetailsView';

const OrderDetailsContainer = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data: order, isLoading, isError } = useGetOrderDetailsQuery(id);
    const [updateStatus, { isLoading: isUpdating }] = useUpdateOrderStatusMutation();

    const [anchorEl, setAnchorEl] = useState(null);
    const openMenu = Boolean(anchorEl);

    const handleMenuClick = (event) => setAnchorEl(event.currentTarget);
    const handleMenuClose = () => setAnchorEl(null);

    const handleStatusChange = async (newStatus) => {
        try {
            await updateStatus({ id, status: newStatus }).unwrap();
            handleMenuClose();
        } catch (err) {
            console.error('Failed to update status:', err);
        }
    };

    return (
        <OrderDetailsView
            order={order}
            isLoading={isLoading}
            isError={isError}
            isUpdating={isUpdating}
            anchorEl={anchorEl}
            openMenu={openMenu}
            onNavigateBack={() => navigate('/orders')}
            onMenuClick={handleMenuClick}
            onMenuClose={handleMenuClose}
            onStatusChange={handleStatusChange}
        />
    );
};

export default OrderDetailsContainer;
