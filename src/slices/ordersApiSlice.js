import { apiSlice } from "../api/apiSlice";

export const ordersApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getOrders: builder.query({
            query: () => '/orders',
            keepUnusedDataFor: 5,
            providesTags: ['Order'],
        }),
        createOrder: builder.mutation({
            query: (newOrder) => ({
                url: '/orders',
                method: 'POST',
                body: newOrder,
            }),
            invalidatesTags: ['Order'],
        }),
        getOrderDetails: builder.query({
            query: (id) => `/orders/${id}`,
            keepUnusedDataFor: 5,
            providesTags: (result, error, id) => [{ type: 'Order', id }],
        }),
        getOrdersByCustomer: builder.query({
            query: (customerName) => `/orders/by-customer/${encodeURIComponent(customerName)}`,
            keepUnusedDataFor: 5,
            providesTags: ['Order'],
        }),
        getReportsSummary: builder.query({
            query: () => '/orders/reports-summary',
            keepUnusedDataFor: 30,
            providesTags: ['Order'],
        }),
        updateOrderStatus: builder.mutation({
            query: ({ id, status }) => ({
                url: `/orders/${id}/status`,
                method: 'PATCH',
                body: { status },
            }),
            invalidatesTags: ['Order'],
        }),
    }),
});

export const {
    useGetOrdersQuery,
    useCreateOrderMutation,
    useGetOrderDetailsQuery,
    useGetOrdersByCustomerQuery,
    useGetReportsSummaryQuery,
    useUpdateOrderStatusMutation
} = ordersApiSlice;
