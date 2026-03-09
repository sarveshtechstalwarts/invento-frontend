import React from 'react';
import { Box, Avatar, Typography, alpha, useTheme } from '@mui/material';
import { motion } from 'framer-motion';

const RecentOrdersList = ({ orders = [] }) => {
    const theme = useTheme();

    if (orders.length === 0) {
        return (
            <Box sx={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.5 }}>
                <Typography variant="body2" fontWeight={800} color="text.secondary" sx={{ letterSpacing: '0.05em' }}>
                    NO RECENT TRANSACTIONS
                </Typography>
            </Box>
        );
    }

    return (
        <Box sx={{
            height: '100%',
            overflowY: 'auto',
            '&::-webkit-scrollbar': { width: '4px' },
            '&::-webkit-scrollbar-thumb': { bgcolor: alpha(theme.palette.divider, 0.1), borderRadius: '10px' }
        }}>
            {orders.slice(0, 8).map((order, index) => (
                <Box
                    key={order.id || index}
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        px: 3, // Synchronized with SectionCard header padding
                        py: 2,
                        borderBottom: `1px solid ${alpha(theme.palette.divider, 0.04)}`,
                        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                        cursor: 'pointer',
                        '&:hover': {
                            bgcolor: alpha(theme.palette.primary.main, 0.02),
                            '& .avatar': {
                                transform: 'scale(1.1)',
                                borderColor: alpha(theme.palette.primary.main, 0.2)
                            }
                        }
                    }}
                >
                    <Box display="flex" alignItems="center" gap={2}>
                        <Avatar
                            src={`https://api.dicebear.com/7.x/shapes/svg?seed=${order.customerName}`}
                            className="avatar"
                            sx={{
                                width: 38, height: 38,
                                borderRadius: '10px',
                                border: `2px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                                bgcolor: alpha(theme.palette.primary.main, 0.05),
                                transition: 'all 0.3s ease'
                            }}
                        />

                        <Box>
                            <Typography variant="subtitle2" fontWeight={800} sx={{ lineHeight: 1.2, color: 'text.primary' }}>
                                {order.customerName}
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, opacity: 0.4, fontSize: '0.65rem' }}>
                                #{String(order.id || '').slice(-6).toUpperCase()} • JUST NOW
                            </Typography>
                        </Box>
                    </Box>
                    <Box sx={{ textAlign: 'right' }}>
                        <Typography variant="subtitle2" fontWeight={900} color="text.primary" sx={{ lineHeight: 1.2 }}>
                            +₹{parseFloat(order.totalAmount).toLocaleString()}
                        </Typography>
                        <Typography variant="caption" sx={{
                            color: 'success.main',
                            fontWeight: 900,
                            textTransform: 'uppercase',
                            fontSize: '0.6rem',
                            letterSpacing: '0.05em',
                            opacity: 0.8
                        }}>
                            VERIFIED
                        </Typography>
                    </Box>
                </Box>
            ))}
        </Box>
    );
};

export default RecentOrdersList;
