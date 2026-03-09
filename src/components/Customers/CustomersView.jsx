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
    TextField,
    InputAdornment,
    IconButton,
    Button
} from '@mui/material';
import { motion } from 'framer-motion';
import CommonTable from '../common/CommonTable';
import {
    Users,
    Search,
    Mail,
    TrendingUp,
    ShoppingBag,
    UserCheck,
    ArrowUpRight,
    Activity,
    ExternalLink
} from 'lucide-react';

const MotionPaper = motion(Paper);

const CustomersView = ({
    customers,
    filteredCustomers,
    isLoading,
    searchTerm,
    onSearchChange,
}) => {
    const theme = useTheme();
    const navigate = useNavigate();

    const columns = [
        {
            field: 'name',
            headerName: 'Customer',
            flex: 1,
            minWidth: 220,
            renderCell: (params) => (
                <Stack direction="row" alignItems="center" spacing={2} sx={{ height: '100%' }}>
                    <Avatar
                        src={`https://api.dicebear.com/7.x/shapes/svg?seed=${params.value}`}
                        sx={{
                            width: 38,
                            height: 38,
                            borderRadius: '10px',
                            border: `2px solid ${alpha(theme.palette.primary.main, 0.12)}`,
                            bgcolor: alpha(theme.palette.primary.main, 0.05),
                            flexShrink: 0,
                        }}
                    />
                    <Box sx={{ minWidth: 0 }}>
                        <Typography variant="body2" fontWeight={800} color="text.primary" noWrap>
                            {params.value}
                        </Typography>
                        <Typography
                            variant="caption"
                            color="text.secondary"
                            fontWeight={700}
                            sx={{ opacity: 0.5, display: 'flex', alignItems: 'center', gap: 0.5 }}
                        >
                            <Mail size={11} />
                            <Box component="span" sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {params.value.split(' ')[0].toLowerCase()}@nexus.network
                            </Box>
                        </Typography>
                    </Box>
                </Stack>
            )
        },
        {
            field: 'orderCount',
            headerName: 'Orders',
            width: 100,
            align: 'center',
            headerAlign: 'center',
            renderCell: (params) => (
                <Box sx={{
                    display: 'inline-flex', alignItems: 'center', gap: 0.75,
                    px: 1.5, py: 0.5, borderRadius: '8px',
                    bgcolor: alpha(theme.palette.primary.main, 0.07)
                }}>
                    <ShoppingBag size={13} color={theme.palette.primary.main} />
                    <Typography variant="body2" fontWeight={900}>{params.value}</Typography>
                </Box>
            )
        },
        {
            field: 'totalSpent',
            headerName: 'Total Spent',
            width: 155,
            align: 'right',
            headerAlign: 'right',
            renderCell: (params) => (
                <Typography variant="body2" fontWeight={900} color="success.main">
                    ₹{Number(params.value).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </Typography>
            )
        },
        {
            field: 'avgOrderValue',
            headerName: 'Avg. Order',
            width: 125,
            align: 'right',
            headerAlign: 'right',
            renderCell: (params) => (
                <Typography variant="body2" fontWeight={700} sx={{ opacity: 0.75 }}>
                    ₹{Number(params.value).toFixed(2)}
                </Typography>
            )
        },
        {
            field: 'lastOrderDate',
            headerName: 'Last Activity',
            width: 155,
            renderCell: (params) => (
                <Stack spacing={0} sx={{ justifyContent: 'center', height: '100%' }}>
                    <Typography variant="body2" fontWeight={800} color="text.primary">
                        {new Date(params.value).toLocaleDateString()}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" fontWeight={700}
                        sx={{ opacity: 0.4 }}>
                        {new Date(params.value).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </Typography>
                </Stack>
            )
        },
        {
            field: 'actions',
            headerName: 'View',
            width: 70,
            sortable: false,
            align: 'center',
            headerAlign: 'center',
            renderCell: (params) => (
                <IconButton
                    size="small"
                    sx={{
                        bgcolor: alpha(theme.palette.primary.main, 0.08),
                        color: 'primary.main',
                        borderRadius: '10px',
                        '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.18) }
                    }}
                    onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/customers/${encodeURIComponent(params.row.name)}`);
                    }}
                >
                    <ExternalLink size={15} />
                </IconButton>
            )
        }
    ];

    return (
        <Container maxWidth="xl" sx={{ pb: 6 }}>

            {/* ── Header ── */}
            <Box
                mb={5}
                display="flex"
                flexDirection={{ xs: 'column', md: 'row' }}
                justifyContent="space-between"
                alignItems={{ xs: 'flex-start', md: 'center' }}
                gap={3}
            >
                <Box>
                    <Typography variant="h4" fontWeight={800} sx={{ letterSpacing: '-0.03em', lineHeight: 1 }}>
                        Customers
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, opacity: 0.6 }}>
                        {customers.length} registered customer{customers.length !== 1 ? 's' : ''}
                    </Typography>
                </Box>

                <Button
                    variant="outlined"
                    startIcon={<UserCheck size={17} />}
                    sx={{ borderRadius: '14px', fontWeight: 700, height: 46, px: 3, whiteSpace: 'nowrap' }}
                >
                    Sync Identities
                </Button>
            </Box>

            {/* ── Stats Row ── */}
            <Grid container spacing={3} sx={{ mb: 5 }}>
                {[
                    {
                        title: 'Total Customers',
                        val: customers.length,
                        icon: <Users size={20} />,
                        color: theme.palette.primary.main,
                        trend: '+4%'
                    },
                    {
                        title: 'Avg. Spend per Customer',
                        val: `₹${(
                            customers.reduce((acc, c) => acc + (c.totalSpent || 0), 0) /
                            (customers.length || 1)
                        ).toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
                        icon: <TrendingUp size={20} />,
                        color: '#10b981',
                        trend: '+12%'
                    },
                    {
                        title: 'Repeat Customers',
                        val: `${(
                            (customers.filter(c => c.orderCount > 1).length / (customers.length || 1)) * 100
                        ).toFixed(1)}%`,
                        icon: <Activity size={20} />,
                        color: '#f59e0b',
                        trend: '+8%'
                    }
                ].map((stat, i) => (
                    <Grid item xs={12} md={4} key={i}>
                        <MotionPaper
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.08 }}
                            sx={{
                                p: 3,
                                borderRadius: '24px',
                                bgcolor: alpha(theme.palette.background.paper, 0.4),
                                backdropFilter: 'blur(20px)',
                                border: `1px solid ${alpha(theme.palette.divider, 0.08)}`,
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                        >
                            {/* glow */}
                            <Box sx={{
                                position: 'absolute', top: -20, right: -20,
                                width: 100, height: 100, borderRadius: '50%',
                                bgcolor: alpha(stat.color, 0.06), filter: 'blur(30px)'
                            }} />

                            <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                                <Box sx={{
                                    p: 1.25, borderRadius: '12px',
                                    bgcolor: alpha(stat.color, 0.1), color: stat.color,
                                    display: 'inline-flex'
                                }}>
                                    {stat.icon}
                                </Box>
                                <Typography
                                    variant="caption"
                                    fontWeight={900}
                                    color="success.main"
                                    sx={{
                                        display: 'flex', alignItems: 'center', gap: 0.3,
                                        bgcolor: alpha('#10b981', 0.1), px: 1, py: 0.5, borderRadius: '6px'
                                    }}
                                >
                                    <ArrowUpRight size={12} /> {stat.trend}
                                </Typography>
                            </Stack>

                            <Box mt={2.5}>
                                <Typography variant="h4" fontWeight={900} sx={{ letterSpacing: '-0.03em' }}>
                                    {stat.val}
                                </Typography>
                                <Typography
                                    variant="caption"
                                    fontWeight={700}
                                    color="text.secondary"
                                    sx={{ opacity: 0.5, textTransform: 'uppercase', letterSpacing: '0.08em' }}
                                >
                                    {stat.title}
                                </Typography>
                            </Box>
                        </MotionPaper>
                    </Grid>
                ))}
            </Grid>

            {/* ── Search + Table ── */}
            <Stack spacing={3}>
                {/* Search */}
                <MotionPaper
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    sx={{
                        p: 2.5,
                        borderRadius: '20px',
                        bgcolor: alpha(theme.palette.background.paper, 0.6),
                        border: `1px solid ${alpha(theme.palette.divider, 0.08)}`
                    }}
                >
                    <TextField
                        placeholder="Search customers by name..."
                        variant="outlined"
                        fullWidth
                        size="small"
                        value={searchTerm}
                        onChange={onSearchChange}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search size={16} color={theme.palette.text.secondary} />
                                </InputAdornment>
                            ),
                            sx: {
                                borderRadius: '12px',
                                bgcolor: alpha(theme.palette.background.default, 0.5),
                                '& fieldset': { borderColor: 'transparent' }
                            }
                        }}
                    />
                </MotionPaper>

                {/* Table */}
                <MotionPaper
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    sx={{
                        height: 620,
                        width: '100%',
                        borderRadius: '24px',
                        overflow: 'hidden',
                        border: `1px solid ${alpha(theme.palette.divider, 0.08)}`,
                        bgcolor: alpha(theme.palette.background.paper, 0.4)
                    }}
                >
                    <CommonTable
                        rows={filteredCustomers}
                        columns={columns}
                        loading={isLoading}
                    />
                </MotionPaper>
            </Stack>
        </Container>
    );
};

export default CustomersView;
