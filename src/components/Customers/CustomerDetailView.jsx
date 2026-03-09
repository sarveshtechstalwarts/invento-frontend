import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Container,
    Typography,
    Box,
    Paper,
    Grid,
    alpha,
    useTheme,
    Avatar,
    Stack,
    Chip,
    IconButton,
    Button,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
} from '@mui/material';
import { motion } from 'framer-motion';
import {
    ArrowLeft,
    ShoppingBag,
    TrendingUp,
    DollarSign,
    Calendar,
    ExternalLink,
    Package,
    Mail,
    Clock,
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip as RechartsTooltip,
    ResponsiveContainer,
} from 'recharts';

const MotionPaper = motion(Paper);

const getStatusColor = (status, theme) => {
    switch (status) {
        case 'Delivered': return theme.palette.success.main;
        case 'Shipped': return theme.palette.info.main;
        case 'Packed': return theme.palette.secondary.main;
        case 'Confirmed': return theme.palette.primary.main;
        case 'Closed': return theme.palette.error.main;
        default: return theme.palette.grey[500];
    }
};

const CustomerDetailView = ({ customerName, orders, isLoading }) => {
    const theme = useTheme();
    const navigate = useNavigate();

    const totalSpent = orders.reduce((s, o) => s + parseFloat(o.totalAmount || 0), 0);
    const avgOrder = totalSpent / (orders.length || 1);

    // Build a spending trend (group by day, last 7 orders max)
    const trendData = [...orders]
        .reverse()
        .slice(-8)
        .map(o => ({
            name: new Date(o.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
            amount: parseFloat(o.totalAmount || 0),
        }));

    const stats = [
        { label: 'Total Orders', value: orders.length, icon: <ShoppingBag size={20} />, color: theme.palette.primary.main },
        { label: 'Total Spent', value: `₹${totalSpent.toLocaleString(undefined, { minimumFractionDigits: 2 })}`, icon: <DollarSign size={20} />, color: '#10b981' },
        { label: 'Avg. Order Value', value: `₹${avgOrder.toFixed(2)}`, icon: <TrendingUp size={20} />, color: '#f59e0b' },
        {
            label: 'Last Order',
            value: orders[0] ? new Date(orders[0].createdAt).toLocaleDateString() : '—',
            icon: <Calendar size={20} />,
            color: '#8b5cf6',
        },
    ];

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload?.length) {
            return (
                <Paper sx={{ p: 2, borderRadius: '16px', bgcolor: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', border: `1px solid ${alpha(theme.palette.divider, 0.2)}` }}>
                    <Typography variant="caption" fontWeight={900} sx={{ color: 'primary.main', display: 'block', mb: 0.5 }}>{label}</Typography>
                    <Typography variant="h6" fontWeight={950} color="white">₹{Number(payload[0].value).toFixed(2)}</Typography>
                </Paper>
            );
        }
        return null;
    };

    return (
        <Container maxWidth="xl" sx={{ pb: 6 }}>
            {/* Header */}
            <Box mb={5} display="flex" alignItems="center" gap={3}>
                <Box display="flex" alignItems="center" gap={2.5} flex={1}>
                    <Avatar
                        src={`https://api.dicebear.com/7.x/shapes/svg?seed=${customerName}`}
                        sx={{ width: 64, height: 64, borderRadius: '20px', border: `2px solid ${alpha(theme.palette.primary.main, 0.15)}` }}
                    />
                    <Box>
                        <Typography variant="h3" fontWeight={1000} sx={{ letterSpacing: '-0.05em', lineHeight: 1 }}>
                            {customerName}
                        </Typography>
                        <Stack direction="row" spacing={1.5} alignItems="center" mt={0.75}>
                            <Typography variant="caption" color="text.secondary" fontWeight={800} sx={{ opacity: 0.5, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <Mail size={12} />{customerName.split(' ')[0].toLowerCase()}@nexus.network
                            </Typography>
                            <Chip
                                label="Verified"
                                size="small"
                                sx={{ bgcolor: alpha('#10b981', 0.1), color: '#10b981', fontWeight: 900, fontSize: '0.6rem', borderRadius: '6px', letterSpacing: '0.08em' }}
                            />
                        </Stack>
                    </Box>
                </Box>
                <Button
                    variant="outlined"
                    startIcon={<Package size={16} />}
                    onClick={() => navigate('/orders')}
                    sx={{ borderRadius: '16px', fontWeight: 900, height: 48, px: 3 }}
                >
                    All Orders
                </Button>
            </Box>

            {/* Stats */}
            <Grid container spacing={3} sx={{ mb: 5 }}>
                {stats.map((stat, i) => (
                    <Grid item size={{ xs: 12, sm: 6, md: 3 }} key={i}>
                        <MotionPaper
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.08 }}
                            sx={{
                                p: 3,
                                borderRadius: '28px',
                                bgcolor: alpha(theme.palette.background.paper, 0.4),
                                backdropFilter: 'blur(20px)',
                                border: `1px solid ${alpha(theme.palette.divider, 0.08)}`,
                                position: 'relative', overflow: 'hidden'
                            }}
                        >
                            <Box sx={{ position: 'absolute', top: -15, right: -15, width: 70, height: 70, borderRadius: '50%', bgcolor: alpha(stat.color, 0.07), filter: 'blur(25px)' }} />
                            <Box sx={{ p: 1.25, borderRadius: '12px', bgcolor: alpha(stat.color, 0.1), color: stat.color, display: 'inline-flex' }}>
                                {stat.icon}
                            </Box>
                            <Typography variant="h4" fontWeight={1000} sx={{ mt: 2, letterSpacing: '-0.03em' }}>{stat.value}</Typography>
                            <Typography variant="caption" fontWeight={900} color="text.secondary" sx={{ opacity: 0.5, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{stat.label}</Typography>
                        </MotionPaper>
                    </Grid>
                ))}
            </Grid>

            <Grid container spacing={4}>
                {/* Spending trend chart */}
                {trendData.length > 1 && (
                    <Grid item size={{ xs: 12, md: 5 }}>
                        <MotionPaper
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            sx={{
                                p: 4, borderRadius: '32px',
                                bgcolor: alpha(theme.palette.background.paper, 0.4),
                                border: `1px solid ${alpha(theme.palette.divider, 0.08)}`,
                                height: 340
                            }}
                        >
                            <Box mb={3}>
                                <Typography variant="h6" fontWeight={1000} sx={{ letterSpacing: '-0.02em' }}>Spending Trend</Typography>
                                <Typography variant="caption" color="text.secondary" fontWeight={700} sx={{ opacity: 0.4 }}>Order value history</Typography>
                            </Box>
                            <Box sx={{ height: 240 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={trendData}>
                                        <defs>
                                            <linearGradient id="custGrad" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor={theme.palette.primary.main} stopOpacity={0.25} />
                                                <stop offset="95%" stopColor={theme.palette.primary.main} stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="4 4" vertical={false} stroke={alpha(theme.palette.divider, 0.05)} />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: theme.palette.text.secondary, fontSize: 10, fontWeight: 800 }} dy={8} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fill: theme.palette.text.secondary, fontSize: 10, fontWeight: 800 }} tickFormatter={v => `₹${v}`} />
                                        <RechartsTooltip content={<CustomTooltip />} />
                                        <Area type="monotone" dataKey="amount" stroke={theme.palette.primary.main} strokeWidth={3} fillOpacity={1} fill="url(#custGrad)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </Box>
                        </MotionPaper>
                    </Grid>
                )}

                {/* Orders Table */}
                <Grid item size={{ xs: 12, md: 12 }}>
                    <MotionPaper
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        sx={{
                            borderRadius: '32px',
                            bgcolor: alpha(theme.palette.background.paper, 0.4),
                            border: `1px solid ${alpha(theme.palette.divider, 0.08)}`,
                            overflow: 'hidden',
                        }}
                    >
                        <Box sx={{ p: 3.5, borderBottom: `1px solid ${alpha(theme.palette.divider, 0.06)}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Box>
                                <Typography variant="h6" fontWeight={1000} sx={{ letterSpacing: '-0.02em' }}>Order History</Typography>
                                <Typography variant="caption" color="text.secondary" fontWeight={800} sx={{ opacity: 0.4 }}>
                                    {orders.length} TRANSACTION{orders.length !== 1 ? 'S' : ''} RECORDED
                                </Typography>
                            </Box>
                        </Box>

                        {isLoading ? (
                            <Box sx={{ p: 6, textAlign: 'center' }}>
                                <Typography color="text.secondary">Loading orders...</Typography>
                            </Box>
                        ) : orders.length === 0 ? (
                            <Box sx={{ p: 6, textAlign: 'center' }}>
                                <ShoppingBag size={40} opacity={0.15} />
                                <Typography color="text.secondary" fontWeight={800} sx={{ mt: 2, opacity: 0.5 }}>No orders found</Typography>
                            </Box>
                        ) : (
                            <Table>
                                <TableHead>
                                    <TableRow sx={{ '& th': { fontWeight: 900, fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.12em', opacity: 0.4, py: 1.5, borderColor: alpha(theme.palette.divider, 0.06) } }}>
                                        <TableCell>Order ID</TableCell>
                                        <TableCell>Status</TableCell>
                                        <TableCell>Items</TableCell>
                                        <TableCell>Amount</TableCell>
                                        <TableCell>Date</TableCell>
                                        <TableCell align="center">View</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {orders.map((order, idx) => (
                                        <TableRow
                                            key={order.id}
                                            component={motion.tr}
                                            initial={{ opacity: 0, x: 10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: idx * 0.04 }}
                                            sx={{
                                                cursor: 'pointer',
                                                '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.03) },
                                                '& td': { borderColor: alpha(theme.palette.divider, 0.05), py: 2 }
                                            }}
                                            onClick={() => navigate(`/orders/${order.id}`)}
                                        >
                                            <TableCell>
                                                <Typography variant="body2" fontWeight={1000} sx={{ fontFamily: 'monospace', color: 'primary.main' }}>
                                                    #{String(order.id).padStart(4, '0')}
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={order.status}
                                                    size="small"
                                                    sx={{
                                                        bgcolor: alpha(getStatusColor(order.status, theme), 0.12),
                                                        color: getStatusColor(order.status, theme),
                                                        fontWeight: 900,
                                                        fontSize: '0.7rem',
                                                        borderRadius: '8px',
                                                    }}
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <Typography variant="body2" fontWeight={900} sx={{ opacity: 0.7 }}>
                                                    {order.items?.length ?? 0} item{(order.items?.length ?? 0) !== 1 ? 's' : ''}
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                <Typography variant="body2" fontWeight={1000} color="success.main">
                                                    ₹{Number(order.totalAmount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                                </Typography>
                                            </TableCell>
                                            <TableCell>
                                                <Stack spacing={0}>
                                                    <Typography variant="body2" fontWeight={900}>{new Date(order.createdAt).toLocaleDateString()}</Typography>
                                                    <Typography variant="caption" color="text.secondary" fontWeight={800} sx={{ opacity: 0.4, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                                        <Clock size={10} />{new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </Typography>
                                                </Stack>
                                            </TableCell>
                                            <TableCell align="center" onClick={e => { e.stopPropagation(); navigate(`/orders/${order.id}`); }}>
                                                <IconButton
                                                    size="small"
                                                    sx={{ bgcolor: alpha(theme.palette.primary.main, 0.08), color: 'primary.main', borderRadius: '10px' }}
                                                >
                                                    <ExternalLink size={14} />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        )}
                    </MotionPaper>
                </Grid>
            </Grid>
        </Container >
    );
};

export default CustomerDetailView;
