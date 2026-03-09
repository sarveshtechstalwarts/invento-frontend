import React from 'react';
import {
    Container,
    Alert,
    Typography,
    Chip,
    Stack,
    Box,
    Button,
    Paper,
    TextField,
    InputAdornment,
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Grid,
    MenuItem,
    LinearProgress,
    alpha,
    useTheme,
    Avatar,
    Tooltip
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { Controller, useWatch } from 'react-hook-form';
import {
    Search,
    Filter,
    Plus,
    Eye,
    ShoppingCart,
    User,
    Download,
    Trash2,
    CheckCircle2,
    AlertTriangle
} from 'lucide-react';
import CommonTable from '../common/CommonTable';

const MotionPaper = motion(Paper);

const getStatusColor = (status) => {
    switch (status) {
        case 'Delivered': return '#10b981';
        case 'Shipped': return '#3b82f6';
        case 'Packed': return '#8b5cf6';
        case 'Confirmed': return '#6366f1';
        case 'Created': return '#94a3b8';
        case 'Closed': return '#ef4444';
        default: return '#94a3b8';
    }
};

const OrdersView = ({
    orders = [],
    filteredOrders = [],
    products = [],
    isLoadingOrders,
    isCreating,
    createOpen,
    searchTerm,
    control,
    errors = {},
    fields = [],
    handleSubmit,
    onSearchChange,
    onCreateOpen,
    onCreateClose,
    onSubmit,
    onAppendItem,
    onRemoveItem,
    onNavigateToDetail,
}) => {

    const theme = useTheme();

    // Reactively watch the items array so prices update on every change
    const watchedItems = useWatch({ control, name: 'items', defaultValue: [] });

    /* ---------------- TABLE COLUMNS ---------------- */

    const columns = [
        {
            field: 'id',
            headerName: 'ID',
            width: 90,
            align: 'left',
            headerAlign: 'left',
            renderCell: (params) => (
                <Typography fontWeight={600} color="text.secondary">
                    #{String(params.value).padStart(3, '0')}
                </Typography>
            )
        },
        {
            field: 'customerName',
            headerName: 'Customer',
            flex: 1,
            minWidth: 260,
            // height: 100,
            renderCell: (params) => (
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        width: '100%',
                        // height: "100px",
                        // backgroundColor: "red"
                    }}
                >
                    <Avatar
                        src={`https://api.dicebear.com/7.x/initials/svg?seed=${params.value}`}
                        sx={{
                            width: 40,
                            height: 40,
                            fontSize: 14,
                            fontWeight: 600
                        }}
                    />

                    <Stack>
                        <Typography fontWeight={600}>
                            {params.value}
                        </Typography>

                        <Typography
                            variant="caption"
                            color="text.secondary"
                        >
                            Order Ref: #{params.row.id}
                        </Typography>
                    </Stack>
                </Box >
            )
        },
        {
            field: 'status',
            headerName: 'Status',
            width: 150,
            align: 'center',
            headerAlign: 'center',
            renderCell: (params) => (
                <Chip
                    label={params.value}
                    size="small"
                    sx={{
                        fontWeight: 600,
                        borderRadius: '8px',
                        backgroundColor: alpha(getStatusColor(params.value), 0.12),
                        color: getStatusColor(params.value)
                    }}
                />
            )
        },
        {
            field: 'totalAmount',
            headerName: 'Amount',
            width: 150,
            align: 'right',
            headerAlign: 'right',
            renderCell: (params) => (
                <Typography fontWeight={600}>
                    ₹{Number(params.value || 0).toLocaleString(undefined, {
                        minimumFractionDigits: 2
                    })}
                </Typography>
            )
        },
        {
            field: 'createdAt',
            headerName: 'Created',
            width: 180,
            renderCell: (params) => {
                const date = new Date(params.value);
                return (
                    <Stack>
                        <Typography fontWeight={600}>
                            {date.toLocaleDateString()}
                        </Typography>
                        <Typography
                            variant="caption"
                            color="text.secondary"
                        >
                            {date.toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit'
                            })}
                        </Typography>
                    </Stack>
                );
            }
        },
        {
            field: 'actions',
            headerName: 'Actions',
            width: 100,
            align: 'center',
            headerAlign: 'center',
            sortable: false,
            renderCell: (params) => (
                <Tooltip title="View Details">
                    <IconButton
                        size="small"
                        onClick={() => onNavigateToDetail(params.row.id)}
                    >
                        <Eye size={18} />
                    </IconButton>
                </Tooltip>
            )
        }
    ];

    /* ---------------- LOADING STATE ---------------- */

    if (isLoadingOrders) {
        return (
            <Box sx={{ width: '100%', pt: 10, display: 'flex', justifyContent: 'center' }}>
                <LinearProgress sx={{ width: 200 }} />
            </Box>
        );
    }

    /* ---------------- UI ---------------- */

    return (
        <Container maxWidth="xl" sx={{ pb: 6 }}>

            {/* HEADER */}
            <Box
                mb={5}
                display="flex"
                flexDirection={{ xs: 'column', md: 'row' }}
                justifyContent="space-between"
                alignItems={{ xs: 'flex-start', md: 'center' }}
                gap={3}
            >
                <Box>
                    <Typography variant="h4" fontWeight={700}>
                        Orders
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {orders.length} total records
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    startIcon={<Plus size={18} />}
                    onClick={onCreateOpen}
                    sx={{ height: 48, borderRadius: '12px', fontWeight: 600 }}
                >
                    Create Order
                </Button>
            </Box>

            {/* SEARCH BAR */}
            <MotionPaper
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                sx={{
                    p: 2,
                    mb: 4,
                    borderRadius: '16px',
                    border: `1px solid ${alpha(theme.palette.divider, 0.08)}`
                }}
            >
                <TextField
                    placeholder="Search orders..."
                    fullWidth
                    size="small"
                    value={searchTerm}
                    onChange={onSearchChange}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <Search size={16} />
                            </InputAdornment>
                        ),
                        sx: { borderRadius: '12px' }
                    }}
                />
            </MotionPaper>

            {/* TABLE */}
            <MotionPaper
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                sx={{
                    height: 650,
                    borderRadius: '20px',
                    overflow: 'hidden',
                    border: `1px solid ${alpha(theme.palette.divider, 0.08)}`
                }}
            >
                <CommonTable
                    rows={filteredOrders}
                    columns={columns}
                    loading={isLoadingOrders}
                    pageSize={12}
                    rowHeight={72}
                />
            </MotionPaper>

            {/* ── CREATE ORDER DIALOG ── */}
            <Dialog
                open={createOpen}
                onClose={onCreateClose}
                maxWidth="sm"
                fullWidth
                PaperProps={{
                    sx: { borderRadius: '24px', backgroundImage: 'none' }
                }}
            >
                {/* Header */}
                <Box sx={{
                    px: 3, pt: 3, pb: 2,
                    borderBottom: `1px solid ${alpha(theme.palette.divider, 0.08)}`,
                    display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between'
                }}>
                    <Box>
                        <Typography variant="h6" fontWeight={900} sx={{ letterSpacing: '-0.01em' }}>
                            Create New Order
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ opacity: 0.6 }}>
                            Fill in customer info and add at least one product
                        </Typography>
                    </Box>
                    <Box sx={{
                        px: 1.5, py: 0.5, borderRadius: '10px',
                        bgcolor: alpha(theme.palette.primary.main, 0.08),
                        color: 'primary.main', fontSize: '0.72rem', fontWeight: 900
                    }}>
                        {fields.length} {fields.length === 1 ? 'item' : 'items'}
                    </Box>
                </Box>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <DialogContent sx={{ px: 3, py: 2.5, maxHeight: '65vh', overflowY: 'auto' }}>
                        <Stack spacing={3}>

                            {/* Server / API error */}
                            {errors?.root?.serverError && (
                                <Alert
                                    severity="error"
                                    sx={{ borderRadius: '12px' }}
                                    onClose={() => { }}
                                >
                                    {errors.root.serverError.message}
                                </Alert>
                            )}

                            {/* ── Customer Name ── */}
                            <Box>
                                <Typography variant="caption" fontWeight={800} sx={{
                                    textTransform: 'uppercase', letterSpacing: '0.1em',
                                    opacity: 0.45, display: 'block', mb: 1
                                }}>
                                    Customer
                                </Typography>
                                <Controller
                                    name="customerName"
                                    control={control}
                                    render={({ field, fieldState }) => (
                                        <TextField
                                            {...field}
                                            placeholder="e.g. Rahul Sharma"
                                            label="Customer Name"
                                            fullWidth
                                            size="small"
                                            autoComplete="off"
                                            error={!!fieldState.error}
                                            helperText={fieldState.error?.message}
                                            InputProps={{
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <User size={15} style={{ opacity: 0.4 }} />
                                                    </InputAdornment>
                                                ),
                                                sx: { borderRadius: '12px' }
                                            }}
                                        />
                                    )}
                                />
                            </Box>

                            {/* ── Order Items ── */}
                            <Box>
                                <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1.5}>
                                    <Typography variant="caption" fontWeight={800} sx={{
                                        textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.45
                                    }}>
                                        Order Items
                                    </Typography>
                                    <Button
                                        size="small"
                                        variant="outlined"
                                        startIcon={<Plus size={13} />}
                                        onClick={onAppendItem}
                                        sx={{
                                            borderRadius: '10px', textTransform: 'none',
                                            fontWeight: 700, fontSize: '0.75rem',
                                            py: 0.4, px: 1.5
                                        }}
                                    >
                                        Add Product
                                    </Button>
                                </Stack>

                                {/* Array-level validation error */}
                                <AnimatePresence>
                                    {errors?.items?.message && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -6 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                        >
                                            <Alert severity="warning" sx={{ mb: 1.5, borderRadius: '10px', py: 0.5, fontSize: '0.8rem' }}>
                                                {errors.items.message}
                                            </Alert>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                {/* Item rows */}
                                <Stack spacing={1.5}>
                                    <AnimatePresence>
                                        {fields.map((field, index) => {
                                            const watchedProductId = watchedItems[index]?.productId;
                                            const watchedQty = Number(watchedItems[index]?.quantity) || 0;
                                            const selectedProduct = products.find(p => String(p.id) === String(watchedProductId));
                                            const lineTotal = selectedProduct ? selectedProduct.price * watchedQty : 0;
                                            const overStock = selectedProduct && watchedQty > selectedProduct.stockLevel;

                                            return (
                                                <motion.div
                                                    key={field.id}
                                                    initial={{ opacity: 0, x: -12 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: 12, height: 0, marginBottom: 0 }}
                                                    transition={{ duration: 0.2 }}
                                                >
                                                    <Paper sx={{
                                                        p: 2, borderRadius: '16px',
                                                        border: `1px solid ${alpha(overStock ? theme.palette.warning.main : theme.palette.divider, overStock ? 0.4 : 0.1)}`,
                                                        bgcolor: alpha(theme.palette.background.default, 0.5),
                                                        transition: 'border-color 0.2s ease'
                                                    }}>
                                                        {/* Row number */}
                                                        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1.5}>
                                                            <Typography variant="caption" fontWeight={800} sx={{ opacity: 0.35 }}>
                                                                Item {index + 1}
                                                            </Typography>
                                                            <Stack direction="row" alignItems="center" spacing={1.5}>
                                                                {selectedProduct && (
                                                                    <Typography variant="caption" color="text.secondary" sx={{ opacity: 0.55 }}>
                                                                        ₹{Number(selectedProduct.price).toLocaleString()} / unit
                                                                    </Typography>
                                                                )}
                                                                {lineTotal > 0 && (
                                                                    <Typography variant="caption" fontWeight={900} color="primary.main">
                                                                        = ₹{lineTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                                                    </Typography>
                                                                )}
                                                            </Stack>
                                                        </Stack>

                                                        {/* ── Field row: Product | Qty | Remove ── */}
                                                        <Stack direction="row" spacing={1.5} alignItems="flex-start">
                                                            {/* Product — flex fill */}
                                                            <Box sx={{ flex: 1, minWidth: 0 }}>
                                                                <Controller
                                                                    name={`items.${index}.productId`}
                                                                    control={control}
                                                                    render={({ field: f, fieldState }) => (
                                                                        <TextField
                                                                            {...f}
                                                                            select
                                                                            label="Product"
                                                                            fullWidth
                                                                            size="small"
                                                                            error={!!fieldState.error}
                                                                            helperText={fieldState.error?.message ?? ' '}
                                                                            InputProps={{ sx: { borderRadius: '10px', height: 40 } }}
                                                                            SelectProps={{
                                                                                displayEmpty: true,
                                                                                renderValue: (val) => {
                                                                                    if (!val) return <span style={{ opacity: 0.4 }}>Select product…</span>;
                                                                                    const p = products.find(x => String(x.id) === String(val));
                                                                                    return p ? p.name : val;
                                                                                }
                                                                            }}
                                                                        >
                                                                            <MenuItem value="" disabled>Select product…</MenuItem>
                                                                            {products.map((p) => (
                                                                                <MenuItem key={p.id} value={String(p.id)}>
                                                                                    <Box>
                                                                                        <Typography variant="body2" fontWeight={700} sx={{ lineHeight: 1.2 }}>
                                                                                            {p.name}
                                                                                        </Typography>
                                                                                        <Typography variant="caption" color="text.secondary">
                                                                                            ₹{Number(p.price).toLocaleString()} &nbsp;·&nbsp;
                                                                                            <span style={{ color: p.stockLevel < 5 ? theme.palette.warning.main : 'inherit' }}>
                                                                                                {p.stockLevel} in stock
                                                                                            </span>
                                                                                        </Typography>
                                                                                    </Box>
                                                                                </MenuItem>
                                                                            ))}
                                                                        </TextField>
                                                                    )}
                                                                />
                                                            </Box>

                                                            {/* Quantity — fixed 90px */}
                                                            <Box sx={{ width: 90, flexShrink: 0 }}>
                                                                <Controller
                                                                    name={`items.${index}.quantity`}
                                                                    control={control}
                                                                    render={({ field: f, fieldState }) => (
                                                                        <TextField
                                                                            {...f}
                                                                            label="Qty"
                                                                            type="number"
                                                                            fullWidth
                                                                            size="small"
                                                                            inputProps={{ min: 1, max: selectedProduct?.stockLevel ?? 9999 }}
                                                                            error={!!fieldState.error || overStock}
                                                                            helperText={
                                                                                fieldState.error?.message ||
                                                                                (overStock ? `Max ${selectedProduct.stockLevel}` : ' ')
                                                                            }
                                                                            InputProps={{ sx: { borderRadius: '10px', height: 40 } }}
                                                                        />
                                                                    )}
                                                                />
                                                            </Box>

                                                            {/* Remove — top-aligned with field */}
                                                            <IconButton
                                                                size="small"
                                                                color="error"
                                                                disabled={fields.length === 1}
                                                                onClick={() => onRemoveItem(index)}
                                                                sx={{
                                                                    mt: '4px',          // aligns with small TextField top
                                                                    flexShrink: 0,
                                                                    borderRadius: '10px',
                                                                    '&:hover': { bgcolor: alpha(theme.palette.error.main, 0.1) }
                                                                }}
                                                            >
                                                                <Trash2 size={16} />
                                                            </IconButton>
                                                        </Stack>

                                                        {/* Stock exceeded warning */}
                                                        {overStock && (
                                                            <Stack direction="row" alignItems="center" spacing={0.75} mt={1}>
                                                                <AlertTriangle size={12} color={theme.palette.warning.main} />
                                                                <Typography variant="caption" color="warning.main" fontWeight={700}>
                                                                    Requested quantity exceeds available stock ({selectedProduct.stockLevel})
                                                                </Typography>
                                                            </Stack>
                                                        )}
                                                    </Paper>
                                                </motion.div>
                                            );
                                        })}
                                    </AnimatePresence>
                                </Stack>
                            </Box>
                        </Stack>
                    </DialogContent>

                    {/* ── Footer ── */}
                    <Box sx={{
                        px: 3, py: 2,
                        borderTop: `1px solid ${alpha(theme.palette.divider, 0.08)}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2
                    }}>
                        {/* Running Total */}
                        <Box>
                            <Typography variant="caption" color="text.secondary" fontWeight={700} sx={{ opacity: 0.5 }}>
                                Estimated Total
                            </Typography>
                            <Typography variant="h6" fontWeight={900} sx={{ letterSpacing: '-0.02em', lineHeight: 1 }}>
                                ₹{watchedItems.reduce((acc, item) => {
                                    const prod = products.find(p => String(p.id) === String(item?.productId));
                                    const qty = Number(item?.quantity) || 0;
                                    return acc + (prod ? prod.price * qty : 0);
                                }, 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </Typography>
                        </Box>

                        <Stack direction="row" spacing={1.5}>
                            <Button
                                onClick={onCreateClose}
                                sx={{ color: 'text.secondary', fontWeight: 700, borderRadius: '12px', px: 2.5 }}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                variant="contained"
                                disabled={isCreating}
                                startIcon={isCreating ? null : <CheckCircle2 size={16} />}
                                sx={{ borderRadius: '12px', fontWeight: 800, px: 3 }}
                            >
                                {isCreating ? 'Creating…' : 'Create Order'}
                            </Button>
                        </Stack>
                    </Box>
                </form>
            </Dialog>

        </Container>
    );
};

export default OrdersView;
