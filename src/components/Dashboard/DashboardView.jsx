import React from "react";
import {
    Typography,
    Grid,
    Box,
    IconButton,
    Tooltip,
    useTheme,
    alpha,
    Button,
    Stack
} from "@mui/material";
import {
    Package,
    ShoppingCart,
    IndianRupee,
    AlertTriangle,
    RefreshCw,
    Download,
    LayoutDashboard,
    ArrowRight
} from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import StatsCard from "../common/StatsCard";
import SectionCard from "../common/SectionCard";
import RevenueChart from "./RevenueChart";
import RecentOrdersList from "./RecentOrdersList";

const DashboardView = ({
    totalRevenue = 0,
    totalStock = 0,
    lowStockItems = 0,
    ordersCount = 0,
    orders = [],
    revenueTrendData = [],
    role = "admin",
    onRefresh
}) => {
    const theme = useTheme();
    const navigate = useNavigate();

    const isAdmin = role === "admin";
    const isManager = role === "manager";

    return (
        <Box
            component={motion.div}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            sx={{ maxWidth: 1600, mx: "auto" }}
        >
            {/* ── Header ── */}
            <Stack
                direction={{ xs: "column", md: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "flex-start", md: "center" }}
                spacing={3}
                mb={5}
            >
                <Stack direction="row" spacing={2} alignItems="center">
                    <Box sx={{
                        p: 1.5,
                        borderRadius: "14px",
                        bgcolor: alpha(theme.palette.primary.main, 0.08),
                        display: "flex", alignItems: "center", justifyContent: "center"
                    }}>
                        <LayoutDashboard size={22} color={theme.palette.primary.main} />
                    </Box>
                    <Box>
                        <Typography variant="h5" fontWeight={800} sx={{ letterSpacing: "-0.02em" }}>
                            Operations Dashboard
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ opacity: 0.6 }}>
                            Overview of inventory, revenue &amp; activity
                        </Typography>
                    </Box>
                </Stack>

                <Stack direction="row" spacing={1.5}>
                    {isAdmin && (
                        <Button
                            variant="outlined"
                            size="small"
                            startIcon={<Download size={15} />}
                            sx={{ textTransform: "none", borderRadius: "12px", px: 2 }}
                        >
                            Export
                        </Button>
                    )}
                    <Tooltip title="Refresh data">
                        <IconButton
                            size="small"
                            onClick={onRefresh ?? (() => window.location.reload())}
                            sx={{
                                border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
                                borderRadius: "12px",
                                transition: "all 0.3s ease",
                                "&:hover": { bgcolor: alpha(theme.palette.primary.main, 0.08) }
                            }}
                        >
                            <RefreshCw size={17} />
                        </IconButton>
                    </Tooltip>
                </Stack>
            </Stack>

            {/* ── Stats ── */}
            <Grid container spacing={3} mb={4}>
                {/* Revenue → Reports */}
                <Grid item size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatsCard
                        title="Total Revenue"
                        value={`₹${totalRevenue.toLocaleString()}`}
                        icon={<IndianRupee />}
                        color="#10b981"
                        trend="up"
                        trendValue="+12.4%"
                        delay={0}
                        onClick={() => navigate("/reports")}
                    />
                </Grid>

                {/* Orders → Orders list */}
                <Grid item size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatsCard
                        title="Total Orders"
                        value={ordersCount.toLocaleString()}
                        icon={<ShoppingCart />}
                        color="#f59e0b"
                        trend="up"
                        trendValue="+6.2%"
                        delay={0.08}
                        onClick={() => navigate("/orders")}
                    />
                </Grid>

                {/* Stock → Inventory */}
                <Grid item size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatsCard
                        title="Total Stock"
                        value={totalStock.toLocaleString()}
                        icon={<Package />}
                        color="#3b82f6"
                        trend="down"
                        trendValue="-2.1%"
                        delay={0.16}
                        onClick={() => navigate("/inventory")}
                    />
                </Grid>

                {/* Low Stock → Inventory (admin/manager only) */}
                {(isAdmin || isManager) && (
                    <Grid item size={{ xs: 12, sm: 6, md: 3 }}>
                        <StatsCard
                            title="Low Stock Alerts"
                            value={lowStockItems}
                            icon={<AlertTriangle />}
                            color="#ef4444"
                            trend="up"
                            trendValue={`${lowStockItems} items`}
                            delay={0.24}
                            onClick={() => navigate("/inventory")}
                        />
                    </Grid>
                )}
            </Grid>

            {/* ── Main Content ── */}
            <Grid container spacing={3}>
                {/* Revenue Chart */}
                <Grid item size={{ xs: 12, lg: 8 }}>
                    <SectionCard
                        title="Revenue Overview"
                        subtitle="Weekly revenue trend"
                    >
                        <Box sx={{ height: 340, mt: 1 }}>
                            <RevenueChart data={revenueTrendData} />
                        </Box>
                    </SectionCard>
                </Grid>

                {/* Recent Orders panel */}
                <Grid item size={{ xs: 12, lg: 4 }}>
                    <SectionCard
                        title="Recent Orders"
                        subtitle="Latest transactions"
                        noPadding
                    >
                        <Box sx={{ height: 340, display: "flex", flexDirection: "column" }}>
                            <Box sx={{ flexGrow: 1, overflowY: "auto", px: 2.5, pt: 2 }}>
                                <RecentOrdersList orders={orders} />
                            </Box>

                            <Box sx={{
                                p: 2,
                                borderTop: `1px solid ${alpha(theme.palette.divider, 0.08)}`
                            }}>
                                <Button
                                    fullWidth
                                    variant="outlined"
                                    size="small"
                                    endIcon={<ArrowRight size={15} />}
                                    onClick={() => navigate("/orders")}
                                    sx={{ textTransform: "none", borderRadius: "12px", fontWeight: 700 }}
                                >
                                    View All Orders
                                </Button>
                            </Box>
                        </Box>
                    </SectionCard>
                </Grid>
            </Grid>
        </Box>
    );
};

export default DashboardView;