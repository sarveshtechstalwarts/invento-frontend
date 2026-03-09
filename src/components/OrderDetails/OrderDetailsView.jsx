import React from "react";
import { useNavigate } from "react-router-dom";
import {
    Box,
    Typography,
    Grid,
    Paper,
    Divider,
    Button,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Chip,
    Stack,
    Menu,
    MenuItem,
    ListItemText,
    useTheme,
    IconButton,
    Avatar,
    Tooltip,
} from "@mui/material";
import {
    ArrowLeft,
    Printer,
    Download,
    Package,
    ChevronDown,
} from "lucide-react";

const statusOptions = [
    "Created",
    "Confirmed",
    "Packed",
    "Shipped",
    "Delivered",
    "Closed",
];

const getStatusColor = (status, theme) => {
    switch (status) {
        case "Delivered":
            return theme.palette.success.main;
        case "Shipped":
            return theme.palette.info.main;
        case "Packed":
            return theme.palette.secondary.main;
        case "Confirmed":
            return theme.palette.primary.main;
        case "Closed":
            return theme.palette.error.main;
        default:
            return theme.palette.grey[600];
    }
};

const OrderDetailsView = ({
    order,
    isLoading,
    isError,
    isUpdating,
    anchorEl,
    openMenu,
    onNavigateBack,
    onMenuClick,
    onMenuClose,
    onStatusChange,
}) => {
    const theme = useTheme();
    const navigate = useNavigate();

    if (isLoading) {
        return (
            <Box
                sx={{
                    height: "80vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <Typography>Loading Order...</Typography>
            </Box>
        );
    }

    if (isError) {
        return (
            <Box textAlign="center" mt={10}>
                <Typography variant="h5" color="error" gutterBottom>
                    Unable to Load Order
                </Typography>
                <Button variant="contained" onClick={() => navigate("/orders")}>
                    Back to Orders
                </Button>
            </Box>
        );
    }

    if (!order) return null;

    return (
        <Box sx={{ py: 4, px: 4, width: "100%" }}>
            {/* HEADER */}
            <Box
                mb={4}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
            >
                <Box display="flex" alignItems="center" gap={2}>
                    <IconButton onClick={onNavigateBack}>
                        <ArrowLeft size={20} />
                    </IconButton>

                    <Box>
                        <Typography variant="h5" fontWeight={600}>
                            Order Details
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Order ID: #{order.id}
                        </Typography>
                    </Box>
                </Box>

                <Stack direction="row" spacing={2}>
                    <Button
                        variant="contained"
                        endIcon={<ChevronDown size={16} />}
                        onClick={onMenuClick}
                        disabled={isUpdating}
                        sx={{
                            minWidth: 140,
                            bgcolor: getStatusColor(order.status, theme),
                        }}
                    >
                        {order.status}
                    </Button>

                    <Tooltip title="Print">
                        <IconButton>
                            <Printer size={18} />
                        </IconButton>
                    </Tooltip>

                    <Tooltip title="Download">
                        <IconButton>
                            <Download size={18} />
                        </IconButton>
                    </Tooltip>
                </Stack>
            </Box>

            {/* MAIN GRID */}
            <Grid container spacing={4}>
                {/* LEFT SIDE */}
                <Grid item size={{ xs: 12, lg: 8 }}>
                    <Paper sx={{ p: 4, borderRadius: 3 }}>
                        <Typography variant="h6" fontWeight={600} mb={3}>
                            Order Items
                        </Typography>

                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell sx={{ width: "45%" }}>Product</TableCell>
                                    <TableCell align="right">Price</TableCell>
                                    <TableCell align="center">Qty</TableCell>
                                    <TableCell align="right">Total</TableCell>
                                </TableRow>
                            </TableHead>

                            <TableBody>
                                {order.items?.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell>
                                            <Box display="flex" alignItems="center" gap={2}>
                                                <Package size={18} />
                                                <Box>
                                                    <Typography fontWeight={500}>
                                                        {item.Product?.name ||
                                                            `Product ${item.productId}`}
                                                    </Typography>
                                                    <Typography
                                                        variant="caption"
                                                        color="text.secondary"
                                                    >
                                                        SKU: {item.Product?.sku || "N/A"}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </TableCell>

                                        <TableCell align="right">
                                            ₹{Number(item.priceAtPurchase).toFixed(2)}
                                        </TableCell>

                                        <TableCell align="center">
                                            {item.quantity}
                                        </TableCell>

                                        <TableCell align="right" sx={{ fontWeight: 600 }}>
                                            ₹
                                            {(
                                                Number(item.priceAtPurchase) *
                                                item.quantity
                                            ).toFixed(2)}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>

                        {/* SUMMARY */}
                        <Box mt={5} display="flex" justifyContent="flex-end">
                            <Box sx={{ width: 350 }}>
                                <Stack spacing={2}>
                                    <Box display="flex" justifyContent="space-between">
                                        <Typography color="text.secondary">
                                            Subtotal
                                        </Typography>
                                        <Typography fontWeight={500}>
                                            ₹{Number(order.totalAmount).toFixed(2)}
                                        </Typography>
                                    </Box>

                                    <Box display="flex" justifyContent="space-between">
                                        <Typography color="text.secondary">
                                            Shipping
                                        </Typography>
                                        <Typography color="success.main">
                                            Free
                                        </Typography>
                                    </Box>

                                    <Divider />

                                    <Box display="flex" justifyContent="space-between">
                                        <Typography variant="h6" fontWeight={600}>
                                            Total
                                        </Typography>
                                        <Typography variant="h6" fontWeight={700}>
                                            ₹{Number(order.totalAmount).toFixed(2)}
                                        </Typography>
                                    </Box>
                                </Stack>
                            </Box>
                        </Box>
                    </Paper>
                </Grid>

                {/* RIGHT SIDE */}
                <Grid item size={{ xs: 12, lg: 4 }}>
                    <Paper sx={{ p: 4, borderRadius: 3 }}>
                        <Typography variant="h6" fontWeight={600} mb={3}>
                            Customer Information
                        </Typography>

                        <Box display="flex" alignItems="center" gap={2} mb={3}>
                            <Avatar sx={{ width: 56, height: 56 }}>
                                {order.customerName?.[0]}
                            </Avatar>

                            <Box>
                                <Typography fontWeight={600}>
                                    {order.customerName}
                                </Typography>
                                <Chip label="Verified" size="small" color="success" />
                            </Box>
                        </Box>

                        <Stack spacing={3}>
                            <Box>
                                <Typography variant="caption" color="text.secondary">
                                    Order Date
                                </Typography>
                                <Typography variant="body2">
                                    {new Date(order.createdAt).toLocaleString()}
                                </Typography>
                            </Box>

                            <Box>
                                <Typography variant="caption" color="text.secondary">
                                    Shipping Address
                                </Typography>
                                <Typography variant="body2">
                                    {order.shippingAddress || "Not Provided"}
                                </Typography>
                            </Box>

                            <Box>
                                <Typography variant="caption" color="text.secondary">
                                    Payment Method
                                </Typography>
                                <Typography variant="body2">
                                    {order.paymentMethod || "Online Payment"}
                                </Typography>
                            </Box>
                        </Stack>
                    </Paper>
                </Grid>
            </Grid>

            {/* STATUS MENU */}
            <Menu anchorEl={anchorEl} open={openMenu} onClose={onMenuClose}>
                <Typography
                    variant="caption"
                    sx={{ px: 2, py: 1, color: "text.secondary" }}
                >
                    Update Order Status
                </Typography>

                {statusOptions.map((status) => (
                    <MenuItem
                        key={status}
                        onClick={() => onStatusChange(status)}
                    >
                        <ListItemText>{status}</ListItemText>
                    </MenuItem>
                ))}
            </Menu>
        </Box>
    );
};

export default OrderDetailsView;




// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import {
//     Container,
//     Paper,
//     Typography,
//     Box,
//     Grid,
//     Divider,
//     Button,
//     Table,
//     TableBody,
//     TableCell,
//     TableContainer,
//     TableHead,
//     TableRow,
//     Chip,
//     Stack,
//     Menu,
//     MenuItem,
//     ListItemText,
//     useTheme,
//     alpha,
//     IconButton,
//     Avatar,
//     Tooltip
// } from '@mui/material';
// import { motion } from 'framer-motion';
// import {
//     ArrowLeft,
//     Printer,
//     Download,
//     Package,
//     ChevronDown,
//     User,
//     Calendar,
//     MapPin,
//     Clock,
//     CreditCard,
//     ClipboardList,
//     ShieldCheck,
//     ArrowUpRight,
//     RefreshCw,
//     Maximize2
// } from 'lucide-react';

// const MotionPaper = motion(Paper);

// const getStatusColor = (status) => {
//     switch (status) {
//         case 'Delivered': return '#10b981';
//         case 'Shipped': return '#3b82f6';
//         case 'Packed': return '#8b5cf6';
//         case 'Confirmed': return '#6366f1';
//         case 'Created': return '#94a3b8';
//         case 'Closed': return '#ef4444';
//         default: return '#94a3b8';
//     }
// };

// const statusOptions = ['Created', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Closed'];

// const OrderDetailsView = ({
//     order,
//     isLoading,
//     isError,
//     isUpdating,
//     anchorEl,
//     openMenu,
//     onNavigateBack,
//     onMenuClick,
//     onMenuClose,
//     onStatusChange,
// }) => {
//     const theme = useTheme();
//     const navigate = useNavigate();

//     if (isLoading) return (
//         <Box sx={{ width: '100%', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default' }}>
//             <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
//                 <RefreshCw size={48} color={theme.palette.primary.main} />
//             </motion.div>
//         </Box>
//     );

//     if (isError) return (
//         <Container maxWidth="xl" sx={{ py: 10, textAlign: 'center' }}>
//             <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
//                 <Typography variant="h4" color="error" fontWeight={900}>CONNECTION_LOST</Typography>
//                 <Typography variant="body1" color="text.secondary" sx={{ mt: 1, mb: 4 }}>The requested order record is inaccessible from this node.</Typography>
//                 <Button variant="contained" sx={{ borderRadius: '14px', px: 4 }} onClick={() => navigate('/orders')}>Restore to Registry</Button>
//             </motion.div>
//         </Container>
//     );

//     if (!order) return <Typography>Record Missing</Typography>;

//     return (
//         <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', position: 'relative', overflow: 'hidden', pb: 10 }}>
//             {/* Ambient glows */}
//             <Box sx={{ position: 'absolute', top: -100, right: -100, width: 400, height: 400, borderRadius: '50%', bgcolor: alpha(theme.palette.primary.main, 0.05), filter: 'blur(80px)', pointerEvents: 'none' }} />
//             <Box sx={{ position: 'absolute', bottom: -100, left: -100, width: 300, height: 300, borderRadius: '50%', bgcolor: alpha(theme.palette.secondary.main, 0.05), filter: 'blur(60px)', pointerEvents: 'none' }} />

//             <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
//                 {/* Header */}
//                 <Box mb={6} pt={4} display="flex" flexDirection={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} gap={3}>
//                     <Box display="flex" alignItems="center" gap={3}>
//                         <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
//                             <Button
//                                 onClick={onNavigateBack}
//                                 sx={{
//                                     minWidth: 56, height: 56,
//                                     bgcolor: alpha(theme.palette.background.paper, 0.4),
//                                     border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
//                                     borderRadius: '20px',
//                                     color: 'text.primary',
//                                     backdropFilter: 'blur(10px)',
//                                     '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.1), borderColor: theme.palette.primary.main }
//                                 }}
//                             >
//                                 <ArrowLeft size={24} />
//                             </Button>
//                         </motion.div>
//                         <Box>
//                             <Typography variant="h2" fontWeight={1000} sx={{ letterSpacing: '-0.06em', lineHeight: 1 }}>
//                                 Order Registry
//                             </Typography>
//                             <Stack direction="row" spacing={1} alignItems="center" mt={1}>
//                                 <Chip
//                                     label={`RNX-${String(order.id).padStart(4, '0')}`}
//                                     size="small"
//                                     sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1), color: 'primary.main', fontWeight: 950, fontSize: '0.65rem', borderRadius: '6px', letterSpacing: '0.1em' }}
//                                 />
//                                 <Box sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: 'text.secondary', opacity: 0.2 }} />
//                                 <Typography variant="caption" color="text.secondary" fontWeight={800} sx={{ opacity: 0.5 }}>ACTIVE_TRANSACTION_MONITOR</Typography>
//                             </Stack>
//                         </Box>
//                     </Box>

//                     <Stack direction="row" spacing={2}>
//                         <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
//                             <Button
//                                 variant="contained"
//                                 endIcon={<ChevronDown size={18} />}
//                                 onClick={onMenuClick}
//                                 disabled={isUpdating}
//                                 sx={{
//                                     borderRadius: '18px', height: 56, px: 4, fontWeight: 900, fontSize: '1rem',
//                                     bgcolor: getStatusColor(order.status),
//                                     '&:hover': { bgcolor: alpha(getStatusColor(order.status), 0.9), boxShadow: `0 20px 40px ${alpha(getStatusColor(order.status), 0.3)}` },
//                                     boxShadow: `0 12px 24px ${alpha(getStatusColor(order.status), 0.2)}`,
//                                     transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
//                                 }}
//                             >
//                                 {order.status.toUpperCase()}
//                             </Button>
//                         </motion.div>
//                         <Tooltip title="Secure Print">
//                             <IconButton sx={{ width: 56, height: 56, bgcolor: alpha(theme.palette.divider, 0.05), border: `1px solid ${alpha(theme.palette.divider, 0.1)}`, borderRadius: '18px' }}>
//                                 <Printer size={20} />
//                             </IconButton>
//                         </Tooltip>
//                         <Tooltip title="Export Ledger">
//                             <IconButton sx={{ width: 56, height: 56, bgcolor: alpha(theme.palette.divider, 0.05), border: `1px solid ${alpha(theme.palette.divider, 0.1)}`, borderRadius: '18px' }}>
//                                 <Download size={20} />
//                             </IconButton>
//                         </Tooltip>
//                     </Stack>
//                 </Box>

//                 <Grid container spacing={4}>
//                     {/* Main Operations Block */}
//                     <Grid item xs={12} lg={8}>
//                         <MotionPaper
//                             initial={{ opacity: 0, y: 30 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
//                             sx={{
//                                 borderRadius: '40px',
//                                 overflow: 'hidden',
//                                 border: '1px solid',
//                                 borderColor: alpha(theme.palette.divider, 0.08),
//                                 bgcolor: alpha(theme.palette.background.paper, 0.4),
//                                 backdropFilter: 'blur(40px)',
//                                 position: 'relative'
//                             }}
//                             elevation={0}
//                         >
//                             <Box sx={{ p: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${alpha(theme.palette.divider, 0.05)}` }}>
//                                 <Box display="flex" alignItems="center" gap={2}>
//                                     <Box sx={{ width: 48, height: 48, borderRadius: '16px', bgcolor: alpha(theme.palette.primary.main, 0.1), color: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//                                         <ClipboardList size={24} />
//                                     </Box>
//                                     <Box>
//                                         <Typography variant="h6" fontWeight={1000} sx={{ letterSpacing: '-0.03em' }}>Bill of Lading</Typography>
//                                         <Typography variant="caption" color="text.secondary" fontWeight={800} sx={{ opacity: 0.4, letterSpacing: '0.1em' }}>VERIFIED_CARGO_LIST</Typography>
//                                     </Box>
//                                 </Box>
//                                 <Chip label="MANIFEST_SYNCED" size="small" sx={{ bgcolor: alpha(theme.palette.success.main, 0.1), color: 'success.main', fontWeight: 900, borderRadius: '8px' }} />
//                             </Box>

//                             <TableContainer>
//                                 <Table>
//                                     <TableHead>
//                                         <TableRow sx={{ bgcolor: alpha(theme.palette.divider, 0.02) }}>
//                                             <TableCell sx={{ fontWeight: 900, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', pl: 5, py: 3, opacity: 0.5 }}>Line Item</TableCell>
//                                             <TableCell align="right" sx={{ fontWeight: 900, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', py: 3, opacity: 0.5 }}>Unit Value</TableCell>
//                                             <TableCell align="center" sx={{ fontWeight: 900, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', py: 3, opacity: 0.5 }}>Qty</TableCell>
//                                             <TableCell align="right" sx={{ fontWeight: 900, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', pr: 5, py: 3, opacity: 0.5 }}>Net Value</TableCell>
//                                         </TableRow>
//                                     </TableHead>
//                                     <TableBody>
//                                         {order.items?.map((item) => (
//                                             <TableRow key={item.id} sx={{ '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.02) } }}>
//                                                 <TableCell sx={{ pl: 5, py: 4 }}>
//                                                     <Box display="flex" alignItems="center" gap={2.5}>
//                                                         <Box sx={{ width: 50, height: 50, borderRadius: '14px', bgcolor: alpha(theme.palette.divider, 0.04), border: `1px solid ${alpha(theme.palette.divider, 0.04)}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//                                                             <Package size={22} opacity={0.3} />
//                                                         </Box>
//                                                         <Box>
//                                                             <Typography variant="body1" fontWeight={1000} sx={{ color: 'text.primary', letterSpacing: '-0.01em' }}>
//                                                                 {item.Product?.name || `Product_ID_${item.productId}`}
//                                                             </Typography>
//                                                             <Typography variant="caption" color="text.secondary" fontWeight={800} sx={{ mt: 0.5, display: 'block', opacity: 0.4 }}>
//                                                                 SKU: {item.Product?.sku || 'N/A'}
//                                                             </Typography>
//                                                         </Box>
//                                                     </Box>
//                                                 </TableCell>
//                                                 <TableCell align="right" sx={{ fontWeight: 800, fontSize: '1.1rem' }}>${Number(item.priceAtPurchase).toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
//                                                 <TableCell align="center">
//                                                     <Box sx={{ px: 2, py: 0.75, borderRadius: '12px', bgcolor: alpha(theme.palette.divider, 0.06), fontWeight: 1000, fontSize: '0.9rem', display: 'inline-block' }}>
//                                                         {item.quantity}
//                                                     </Box>
//                                                 </TableCell>
//                                                 <TableCell align="right" sx={{ fontWeight: 1000, pr: 5, fontSize: '1.2rem', color: theme.palette.text.primary }}>
//                                                     ${(Number(item.priceAtPurchase) * item.quantity).toLocaleString(undefined, { minimumFractionDigits: 2 })}
//                                                 </TableCell>
//                                             </TableRow>
//                                         ))}
//                                     </TableBody>
//                                 </Table>
//                             </TableContainer>

//                             {/* Financial Summary */}
//                             <Box sx={{ p: 5, bgcolor: alpha(theme.palette.divider, 0.02), borderTop: `1px solid ${alpha(theme.palette.divider, 0.04)}` }}>
//                                 <Grid container justifyContent="flex-end">
//                                     <Grid item xs={12} md={6}>
//                                         <Stack spacing={3}>
//                                             <Box display="flex" justifyContent="space-between">
//                                                 <Typography variant="body2" fontWeight={800} color="text.secondary" sx={{ letterSpacing: '0.1em' }}>GROSS_SUMMARY</Typography>
//                                                 <Typography variant="h6" fontWeight={1000}>${Number(order.totalAmount).toLocaleString(undefined, { minimumFractionDigits: 2 })}</Typography>
//                                             </Box>
//                                             <Box display="flex" justifyContent="space-between" alignItems="center">
//                                                 <Typography variant="body2" fontWeight={800} color="text.secondary" sx={{ letterSpacing: '0.1em' }}>LOGISTICS_FEE</Typography>
//                                                 <Typography variant="body1" fontWeight={1000} color="success.main">FREE_WAIVER</Typography>
//                                             </Box>
//                                             <Divider sx={{ my: 1, opacity: 0.05, borderStyle: 'dashed' }} />
//                                             <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mt: 1 }}>
//                                                 <Box>
//                                                     <Typography variant="h4" fontWeight={1000} sx={{ letterSpacing: '-0.04em', lineHeight: 1, color: 'text.primary' }}>Total Due</Typography>
//                                                     <Typography variant="caption" fontWeight={900} sx={{ color: 'primary.main', textTransform: 'uppercase', letterSpacing: '0.15em', mt: 0.5, display: 'block', opacity: 0.8 }}>Final_Settlement_Net</Typography>
//                                                 </Box>
//                                                 <Typography variant="h2" fontWeight={1000} color="primary.main" sx={{
//                                                     letterSpacing: '-0.06em',
//                                                     lineHeight: 0.8,
//                                                     fontSize: '4rem',
//                                                     filter: `drop-shadow(0 0 15px ${alpha(theme.palette.primary.main, 0.25)})`
//                                                 }}>
//                                                     ${Number(order.totalAmount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
//                                                 </Typography>
//                                             </Box>
//                                         </Stack>
//                                     </Grid>
//                                 </Grid>
//                             </Box>
//                         </MotionPaper>
//                     </Grid>

//                     {/* Side Widgets */}
//                     <Grid item xs={12} lg={4}>
//                         <Stack spacing={4}>
//                             {/* Entity Profile */}
//                             <MotionPaper
//                                 initial={{ opacity: 0, x: 30 }}
//                                 animate={{ opacity: 1, x: 0 }}
//                                 transition={{ duration: 0.6, delay: 0.2 }}
//                                 sx={{ p: 4, borderRadius: '40px', border: '1px solid', borderColor: alpha(theme.palette.divider, 0.08), bgcolor: alpha(theme.palette.background.paper, 0.5), backdropFilter: 'blur(30px)' }}
//                             >
//                                 <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 5 }}>
//                                     <Box display="flex" alignItems="center" gap={1.5}>
//                                         <User size={20} color={theme.palette.primary.main} />
//                                         <Typography variant="h6" fontWeight={1000} sx={{ letterSpacing: '-0.02em' }}>Entity Profile</Typography>
//                                     </Box>
//                                     <IconButton size="small" sx={{ bgcolor: alpha(theme.palette.divider, 0.05), borderRadius: '12px' }}><Maximize2 size={16} /></IconButton>
//                                 </Box>
//                                 <Stack spacing={4}>
//                                     <Box display="flex" alignItems="center" gap={3}>
//                                         <Avatar
//                                             src={`https://api.dicebear.com/7.x/shapes/svg?seed=${order.customerName}`}
//                                             sx={{ width: 80, height: 80, borderRadius: '24px', border: `3px solid ${alpha(theme.palette.primary.main, 0.1)}`, bgcolor: alpha(theme.palette.primary.main, 0.05) }}
//                                         />
//                                         <Box>
//                                             <Typography variant="h4" fontWeight={1000} sx={{ letterSpacing: '-0.03em', lineHeight: 1.1 }}>{order.customerName}</Typography>
//                                             <Typography variant="caption" fontWeight={900} sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5, bgcolor: alpha(theme.palette.success.main, 0.1), color: 'success.main', px: 1.5, py: 0.5, borderRadius: '6px', width: 'fit-content' }}>
//                                                 <ShieldCheck size={12} /> VERIFIED_MASTER_ENTITY
//                                             </Typography>
//                                         </Box>
//                                     </Box>

//                                     <Stack spacing={2}>
//                                         {[
//                                             { icon: <Calendar />, label: 'EXECUTION_TS', value: new Date(order.createdAt).toLocaleString(), color: 'primary' },
//                                             { icon: <MapPin />, label: 'SHIP_VECTOR', value: 'Nexus Logistics Hub, Grid 7-B, Sector 4', color: 'secondary' },
//                                             { icon: <CreditCard />, label: 'SETTLEMENT', value: 'ENCRYPTED_LEDGER_TRANSFER', color: 'success' }
//                                         ].map((item, i) => (
//                                             <Box key={i} sx={{ p: 2.5, borderRadius: '24px', bgcolor: alpha(theme.palette.divider, 0.03), display: 'flex', gap: 2.5, transition: 'all 0.3s ease', '&:hover': { bgcolor: alpha(theme.palette.divider, 0.05) } }}>
//                                                 <Box sx={{ p: 1.25, borderRadius: '12px', bgcolor: alpha(theme.palette[item.color].main, 0.1), color: `${item.color}.main`, height: 'fit-content' }}>
//                                                     {item.icon}
//                                                 </Box>
//                                                 <Box>
//                                                     <Typography variant="caption" display="block" color="text.secondary" fontWeight={1000} sx={{ opacity: 0.3, mb: 0.25, letterSpacing: '0.1em' }}>{item.label}</Typography>
//                                                     <Typography variant="body2" fontWeight={1000} sx={{ opacity: 0.8 }}>{item.value}</Typography>
//                                                 </Box>
//                                             </Box>
//                                         ))}
//                                     </Stack>
//                                 </Stack>
//                             </MotionPaper>

//                             {/* Transaction Trace */}
//                             <MotionPaper
//                                 initial={{ opacity: 0, x: 30 }}
//                                 animate={{ opacity: 1, x: 0 }}
//                                 transition={{ duration: 0.6, delay: 0.4 }}
//                                 sx={{ p: 4, borderRadius: '40px', border: '1px solid', borderColor: alpha(theme.palette.divider, 0.08), bgcolor: alpha(theme.palette.background.paper, 0.5), backdropFilter: 'blur(30px)' }}
//                             >
//                                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 5 }}>
//                                     <Clock size={20} color={theme.palette.primary.main} />
//                                     <Typography variant="h6" fontWeight={1000} sx={{ letterSpacing: '-0.02em' }}>Transaction Trace</Typography>
//                                 </Box>

//                                 <Box sx={{ pl: 5, position: 'relative', pb: 2 }}>
//                                     <Box sx={{ position: 'absolute', left: 7, top: 0, bottom: 0, width: 2, bgcolor: alpha(theme.palette.divider, 0.1), borderRadius: '1px' }} />
//                                     <Stack spacing={6}>
//                                         {[
//                                             { label: 'GENESIS_NODE_CREATED', sub: 'INITIAL_REGISTRY_COMMIT', ts: new Date(order.createdAt).toLocaleTimeString(), active: true },
//                                             { label: 'STOCK_RESERVATION', sub: 'INVENTORY_LOCK_GRANTED', ts: 'AWAITING_SYNC', active: order.status !== 'Created' },
//                                             { label: 'LOGISTICS_READY', sub: 'CARRIER_NOTIFIED', ts: 'PENDING_HUB', active: !['Created', 'Confirmed'].includes(order.status) }
//                                         ].map((step, i) => (
//                                             <Box key={i} sx={{ position: 'relative', opacity: step.active ? 1 : 0.2 }}>
//                                                 <Box sx={{
//                                                     position: 'absolute', left: -50, top: 4,
//                                                     width: 16, height: 16, borderRadius: '50%',
//                                                     bgcolor: step.active ? (i === 0 ? 'success.main' : 'primary.main') : 'divider',
//                                                     border: `5px solid ${theme.palette.background.paper}`,
//                                                     zIndex: 2,
//                                                     boxShadow: step.active ? `0 0 20px ${alpha(i === 0 ? theme.palette.success.main : theme.palette.primary.main, 0.4)}` : 'none'
//                                                 }} />
//                                                 <Typography variant="body1" fontWeight={1000} sx={{ letterSpacing: '-0.01em' }}>{step.label}</Typography>
//                                                 <Box display="flex" alignItems="center" gap={1} mt={0.5}>
//                                                     <Typography variant="caption" color="text.secondary" fontWeight={900} sx={{ opacity: 0.4 }}>{step.sub}</Typography>
//                                                     <Box sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: 'text.secondary', opacity: 0.2 }} />
//                                                     <Typography variant="caption" color="primary.main" fontWeight={1000}>{step.ts}</Typography>
//                                                 </Box>
//                                             </Box>
//                                         ))}
//                                     </Stack>
//                                 </Box>
//                             </MotionPaper>
//                         </Stack>
//                     </Grid>
//                 </Grid>
//             </Container>

//             {/* Status Menu */}
//             <Menu
//                 anchorEl={anchorEl}
//                 open={openMenu}
//                 onClose={onMenuClose}
//                 PaperProps={{
//                     sx: {
//                         borderRadius: '28px', mt: 2,
//                         boxShadow: '0 40px 100px -20px rgba(0,0,0,0.6)',
//                         border: `1px solid ${alpha(theme.palette.divider, 0.15)}`,
//                         bgcolor: alpha(theme.palette.background.paper, 0.95),
//                         backdropFilter: 'blur(20px)',
//                         minWidth: 260, p: 2
//                     }
//                 }}
//             >
//                 <Typography variant="caption" fontWeight={1000} sx={{ px: 2, pb: 2, display: 'block', opacity: 0.3, letterSpacing: '0.2em' }}>COMMAND_OVERRIDE</Typography>
//                 {statusOptions.map((status) => (
//                     <MenuItem
//                         key={status}
//                         onClick={() => onStatusChange(status)}
//                         sx={{
//                             p: 2.5, borderRadius: '20px', my: 0.75,
//                             transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
//                             '&:hover': {
//                                 bgcolor: alpha(getStatusColor(status), 0.15),
//                                 transform: 'scale(1.02) translateX(8px)',
//                                 '& .MuiListItemText-primary': { color: getStatusColor(status) }
//                             }
//                         }}
//                     >
//                         <ListItemText primaryTypographyProps={{ fontWeight: 1000, fontSize: '0.95rem', letterSpacing: '0.1em', sx: { transition: 'color 0.3s ease' } }}>
//                             {status.toUpperCase()}
//                         </ListItemText>
//                         <ArrowUpRight size={18} opacity={0.3} />
//                     </MenuItem>
//                 ))}
//             </Menu>
//         </Box>
//     );
// };

// export default OrderDetailsView;
