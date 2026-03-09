import React from "react";
import {
    Alert,
    Button,
    Container,
    Typography,
    Box,
    Stack,
    TextField,
    InputAdornment,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Grid,
    Paper,
    LinearProgress,
    IconButton,
    useTheme,
    alpha,
    Divider,
} from "@mui/material";
import { motion } from "framer-motion";
import { Controller } from "react-hook-form";
import {
    Plus,
    Search,
    Package,
    Truck,
    Edit2,
    Trash2,
    AlertCircle,
    Download,
    Archive,
    Boxes,
} from "lucide-react";
import CommonTable from "../common/CommonTable";

const MotionPaper = motion(Paper);

const InventoryView = ({
    products = [],
    filteredProducts = [],
    isLoading,
    open,
    editingProduct,
    searchTerm,
    deleteConfirm,
    deleteError,
    isAdding,
    isUpdating,
    control,
    errors = {},
    handleSubmit,
    onSearchChange,
    onOpen,
    onClose,
    onSubmit,
    onDeleteRequest,
    onDeleteConfirm,
    onDeleteCancel,
}) => {
    const theme = useTheme();

    const totalUnits = products.reduce(
        (acc, p) => acc + Number(p.stockLevel || 0),
        0
    );

    const columns = [
        {
            field: "sku",
            headerName: "SKU ID",
            width: 140,
            renderCell: (params) => (
                <Typography
                    variant="body2"
                    fontWeight={700}
                    sx={{
                        color: "primary.main",
                        px: 1.2,
                        py: 0.5,
                        borderRadius: "8px",
                        bgcolor: alpha(theme.palette.primary.main, 0.08),
                    }}
                >
                    {params.value}
                </Typography>
            ),
        },
        {
            field: "name",
            headerName: "Commodity Profile",
            flex: 1,
            minWidth: 240,
            renderCell: (params) => (
                <Box sx={{ display: "flex", alignItems: "center", height: "100%", width: "100%" }}>
                    <Stack direction="row" spacing={2} alignItems="center" sx={{ width: "100%" }}>
                        <Box
                            sx={{
                                width: 40, height: 40, minWidth: 40,
                                borderRadius: "12px",
                                bgcolor: alpha(theme.palette.primary.main, 0.08),
                                display: "flex", alignItems: "center", justifyContent: "center",
                            }}
                        >
                            <Boxes size={18} />
                        </Box>
                        <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                            <Typography sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                                {params.value}
                            </Typography>
                            <Typography variant="caption" sx={{ color: "text.secondary", lineHeight: 1.2, mt: 0.3 }}>
                                {params.row.category}
                            </Typography>
                        </Box>
                    </Stack>
                </Box>
            ),
        },
        {
            field: "stockLevel",
            headerName: "Inventory Buffer",
            width: 180,
            renderCell: (params) => {
                const stock = params.value || 0;
                let color = theme.palette.success.main;
                if (stock < 10) color = theme.palette.error.main;
                else if (stock < 50) color = theme.palette.warning.main;

                return (
                    <Stack direction="row" alignItems="center" spacing={2} width="100%">
                        <Box sx={{ flex: 1, height: 6, borderRadius: 10, bgcolor: alpha(color, 0.2), overflow: "hidden" }}>
                            <Box
                                sx={{
                                    width: `${Math.min(stock, 100)}%`,
                                    height: "100%",
                                    borderRadius: 10,
                                    bgcolor: color,
                                    transition: "width 0.4s ease",
                                }}
                            />
                        </Box>
                        <Typography fontWeight={600} sx={{ minWidth: 30 }}>{stock}</Typography>
                    </Stack>
                );
            },
        },
        {
            field: "price",
            headerName: "Market Valuation",
            width: 160,
            align: "right",
            headerAlign: "right",
            renderCell: (params) => (
                <Typography fontWeight={700}>
                    ₹{Number(params.value).toLocaleString()}
                </Typography>
            ),
        },
        {
            field: "actions",
            headerName: "Console",
            width: 120,
            sortable: false,
            renderCell: (params) => (
                <Stack direction="row" spacing={1}>
                    <IconButton size="small" onClick={() => onOpen(params.row)}>
                        <Edit2 size={16} />
                    </IconButton>
                    <IconButton size="small" color="error" onClick={() => onDeleteRequest(params.row)}>
                        <Trash2 size={16} />
                    </IconButton>
                </Stack>
            ),
        },
    ];

    if (isLoading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", pt: 10 }}>
                <LinearProgress sx={{ width: 240 }} />
            </Box>
        );
    }

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            {/* Header */}
            <Box mb={4} display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2}>
                <Box>
                    <Typography variant="h4" fontWeight={800}>Supply Hub</Typography>
                    <Typography variant="body2" color="text.secondary">
                        Total Inventory Units: {totalUnits}
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<Plus size={18} />}
                    onClick={() => onOpen()}
                    sx={{ height: 44, px: 3, borderRadius: "12px" }}
                >
                    Register Commodity
                </Button>
            </Box>

            {/* Search */}
            <MotionPaper
                sx={{ p: 2, borderRadius: '16px', mb: 3, border: `1px solid ${alpha(theme.palette.divider, 0.08)}` }}
            >
                <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems="center">
                    <TextField
                        placeholder="Search by name or SKU..."
                        fullWidth
                        size="small"
                        value={searchTerm}
                        onChange={onSearchChange}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start"><Search size={16} /></InputAdornment>
                            ),
                            sx: { borderRadius: '10px' },
                        }}
                    />
                    <Stack direction="row" spacing={2} flexShrink={0}>
                        <Button size="small" startIcon={<Archive size={15} />} variant="outlined" sx={{ borderRadius: '10px', whiteSpace: 'nowrap' }}>
                            Categories
                        </Button>
                        <Button size="small" startIcon={<Download size={15} />} variant="outlined" sx={{ borderRadius: '10px', whiteSpace: 'nowrap' }}>
                            Manifest
                        </Button>
                    </Stack>
                </Stack>
            </MotionPaper>

            {/* Table */}
            <Paper sx={{ borderRadius: "16px", overflow: "hidden", border: `1px solid ${alpha(theme.palette.divider, 0.08)}` }}>
                <Box sx={{ height: "calc(100vh - 320px)" }}>
                    <CommonTable rows={filteredProducts} columns={columns} loading={isLoading} />
                </Box>
            </Paper>

            {/* Add / Edit Dialog */}
            <Dialog
                open={open}
                onClose={onClose}
                maxWidth="sm"
                fullWidth
                PaperProps={{ sx: { borderRadius: "24px", backgroundImage: "none", p: 1 } }}
            >
                <DialogTitle sx={{ px: 4, pt: 4, pb: 2 }}>
                    <Box display="flex" alignItems="center" gap={2}>
                        <Box sx={{ p: 1.5, borderRadius: "14px", bgcolor: "primary.main", color: "white" }}>
                            <Archive size={22} />
                        </Box>
                        <Box>
                            <Typography variant="h6" fontWeight={800}>
                                {editingProduct ? "Edit Product" : "Register New Commodity"}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                {editingProduct ? `SKU: ${editingProduct.sku}` : "New product"}
                            </Typography>
                        </Box>
                    </Box>
                </DialogTitle>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <DialogContent sx={{ px: 4, py: 2 }}>
                        <Stack spacing={3}>
                            {/* Backend error banner */}
                            {errors?.root?.serverError && (
                                <Alert severity="error" sx={{ borderRadius: "12px" }}>
                                    {errors.root.serverError.message}
                                </Alert>
                            )}

                            <Controller
                                name="name"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <TextField
                                        {...field}
                                        label="Product Name"
                                        fullWidth
                                        error={!!fieldState.error}
                                        helperText={fieldState.error?.message}
                                        InputProps={{
                                            sx: { borderRadius: "12px" },
                                            startAdornment: <Package size={16} style={{ marginRight: 10, opacity: 0.4 }} />,
                                        }}
                                    />
                                )}
                            />

                            <Grid container spacing={2}>
                                <Grid item xs={6}>
                                    <Controller
                                        name="category"
                                        control={control}
                                        render={({ field, fieldState }) => (
                                            <TextField
                                                {...field}
                                                label="Category"
                                                fullWidth
                                                error={!!fieldState.error}
                                                helperText={fieldState.error?.message}
                                                InputProps={{ sx: { borderRadius: "12px" } }}
                                            />
                                        )}
                                    />
                                </Grid>
                                <Grid item xs={6}>
                                    <Controller
                                        name="sku"
                                        control={control}
                                        render={({ field, fieldState }) => (
                                            <TextField
                                                {...field}
                                                label="SKU"
                                                fullWidth
                                                disabled={!!editingProduct}
                                                error={!!fieldState.error}
                                                helperText={fieldState.error?.message}
                                                InputProps={{ sx: { borderRadius: "12px" } }}
                                            />
                                        )}
                                    />
                                </Grid>
                            </Grid>

                            <Divider sx={{ opacity: 0.06 }} />

                            <Grid container spacing={2}>
                                <Grid item xs={6}>
                                    <Controller
                                        name="price"
                                        control={control}
                                        render={({ field, fieldState }) => (
                                            <TextField
                                                {...field}
                                                label="Price (₹)"
                                                type="number"
                                                fullWidth
                                                error={!!fieldState.error}
                                                helperText={fieldState.error?.message}
                                                InputProps={{ sx: { borderRadius: "12px" } }}
                                            />
                                        )}
                                    />
                                </Grid>
                                <Grid item xs={6}>
                                    <Controller
                                        name="stockLevel"
                                        control={control}
                                        render={({ field, fieldState }) => (
                                            <TextField
                                                {...field}
                                                label="Stock Level"
                                                type="number"
                                                fullWidth
                                                error={!!fieldState.error}
                                                helperText={fieldState.error?.message}
                                                InputProps={{ sx: { borderRadius: "12px" } }}
                                            />
                                        )}
                                    />
                                </Grid>
                            </Grid>

                            <Controller
                                name="supplier"
                                control={control}
                                render={({ field, fieldState }) => (
                                    <TextField
                                        {...field}
                                        label="Supplier (optional)"
                                        fullWidth
                                        error={!!fieldState.error}
                                        helperText={fieldState.error?.message}
                                        InputProps={{
                                            sx: { borderRadius: "12px" },
                                            startAdornment: <Truck size={16} style={{ marginRight: 10, opacity: 0.4 }} />,
                                        }}
                                    />
                                )}
                            />
                        </Stack>
                    </DialogContent>

                    <DialogActions sx={{ px: 4, pb: 4, pt: 2 }}>
                        <Button onClick={onClose} sx={{ color: "text.secondary", fontWeight: 800 }}>Cancel</Button>
                        <Button
                            type="submit"
                            variant="contained"
                            disabled={isAdding || isUpdating}
                            sx={{ borderRadius: "12px", px: 4, height: 48, fontWeight: 900 }}
                        >
                            {(isAdding || isUpdating) ? "Saving..." : (editingProduct ? "Save Changes" : "Register")}
                        </Button>
                    </DialogActions>
                </form>
            </Dialog>

            {/* Delete Confirm Dialog */}
            <Dialog
                open={Boolean(deleteConfirm)}
                onClose={onDeleteCancel}
                PaperProps={{ sx: { borderRadius: "24px", p: 1, maxWidth: 420 } }}
            >
                <DialogTitle sx={{ fontWeight: 800, color: "error.main" }}>
                    Confirm Deletion
                </DialogTitle>
                <DialogContent>
                    <Stack spacing={2}>
                        <Box display="flex" alignItems="flex-start" gap={2}>
                            <AlertCircle size={28} color={theme.palette.error.main} style={{ flexShrink: 0, marginTop: 2 }} />
                            <Typography variant="body2" fontWeight={600} sx={{ opacity: 0.8 }}>
                                Are you sure you want to delete <strong>{deleteConfirm?.name}</strong>? This cannot be undone.
                            </Typography>
                        </Box>
                        {/* Backend delete error */}
                        {deleteError && (
                            <Alert severity="error" sx={{ borderRadius: "12px" }}>
                                {deleteError}
                            </Alert>
                        )}
                    </Stack>
                </DialogContent>
                <DialogActions sx={{ px: 3, pb: 3 }}>
                    <Button onClick={onDeleteCancel} sx={{ fontWeight: 800, color: "text.secondary" }}>Cancel</Button>
                    <Button
                        onClick={onDeleteConfirm}
                        variant="contained"
                        color="error"
                        sx={{ borderRadius: "12px", fontWeight: 900, px: 3 }}
                    >
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default InventoryView;