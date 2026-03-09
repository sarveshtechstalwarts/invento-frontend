import React from "react";
import { useNavigate } from "react-router-dom";
import {
    Container,
    Typography,
    Box,
    Grid,
    Paper,
    alpha,
    useTheme,
    Stack,
    IconButton,
    Button,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Chip,
    Avatar,
} from "@mui/material";
import { motion } from "framer-motion";
import {
    TrendingUp,
    Download,
    Users,
    ShoppingBag,
    ExternalLink,
    ArrowRight,
} from "lucide-react";
import {
    AreaChart,
    Area,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip as RechartsTooltip,
    ResponsiveContainer,
    Cell,
    PieChart,
    Pie,
} from "recharts";

const MotionPaper = motion(Paper);

const ReportsView = ({
    products,
    orders,
    categoryData,
    orderTrendData,
    monthlyTrend,
    topProducts,
    totalStockValue,
    totalRevenue,
    avgOrderValue,
    uniqueCustomers,
}) => {
    const theme = useTheme();
    const navigate = useNavigate();

    const COLORS = [
        theme.palette.primary.main,
        "#10b981",
        "#f59e0b",
        "#ef4444",
        "#6366f1",
    ];

    return (
        <Container maxWidth="xl" sx={{ py: 5 }}>
            {/* ================= HEADER ================= */}
            <Box
                mb={5}
                display="flex"
                flexDirection={{ xs: "column", md: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "flex-start", md: "center" }}
                gap={3}
            >
                <Box>
                    <Typography variant="h4" fontWeight={700}>
                        Business Overview
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Track revenue, orders and performance insights
                    </Typography>
                </Box>

                <Stack direction="row" spacing={2}>
                    <Button
                        variant="outlined"
                        onClick={() => navigate("/customers")}
                        sx={{ borderRadius: 2 }}
                    >
                        Customers
                    </Button>
                    <Button
                        variant="outlined"
                        onClick={() => navigate("/orders")}
                        sx={{ borderRadius: 2 }}
                    >
                        Orders
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<Download size={18} />}
                        sx={{ borderRadius: 2 }}
                    >
                        Export
                    </Button>
                </Stack>
            </Box>

            {/* ================= KPI SECTION ================= */}
            <Grid container spacing={3} mb={5}>
                {[
                    { title: "Total Revenue", value: totalRevenue || 84350, prefix: "₹" },
                    { title: "Stock Value", value: totalStockValue || 126800, prefix: "₹" },
                    { title: "Average Order", value: avgOrderValue || 215, prefix: "₹" },
                    { title: "Products", value: products.length || 48 },
                    { title: "Customers", value: uniqueCustomers || 312 },
                    { title: "Orders", value: orders.length || 392 },
                ].map((item, index) => (
                    <Grid item size={{ xs: 6, md: 6 }} key={index}>
                        <MotionPaper
                            whileHover={{ y: -4 }}
                            transition={{ duration: 0.2 }}
                            sx={{
                                p: 3,
                                borderRadius: 3,
                                border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                                height: "100%",
                            }}
                        >
                            <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ textTransform: "uppercase", fontWeight: 600 }}
                            >
                                {item.title}
                            </Typography>

                            <Typography variant="h6" fontWeight={700} mt={1}>
                                {item.prefix}
                                {Number(item.value).toLocaleString()}
                            </Typography>
                        </MotionPaper>
                    </Grid>
                ))}
            </Grid>

            {/* ================= CHART SECTION ================= */}
            <Grid container spacing={3} mb={4}>
                {/* Monthly Revenue */}
                <Grid item size={{ xs: 6, md: 6 }}>
                    <Paper
                        sx={{
                            p: 3,
                            borderRadius: 3,
                            border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                            height: 420,
                        }}
                    >
                        <Typography variant="h6" fontWeight={600} mb={3}>
                            Monthly Revenue
                        </Typography>

                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={monthlyTrend}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <RechartsTooltip />
                                <Bar dataKey="revenue" fill={theme.palette.primary.main} />
                            </BarChart>
                        </ResponsiveContainer>
                    </Paper>
                </Grid>

                {/* Category Distribution */}
                <Grid item size={{ xs: 6, md: 6 }}>
                    <Paper
                        sx={{
                            p: 3,
                            borderRadius: 3,
                            border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                            height: 420,
                        }}
                    >
                        <Typography variant="h6" fontWeight={600} mb={3}>
                            Category Distribution
                        </Typography>

                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    dataKey="value"
                                    innerRadius={60}
                                    outerRadius={100}
                                >
                                    {categoryData.map((_, index) => (
                                        <Cell
                                            key={index}
                                            fill={COLORS[index % COLORS.length]}
                                        />
                                    ))}
                                </Pie>
                                <RechartsTooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </Paper>
                </Grid>
            </Grid>

            {/* ================= TOP PRODUCTS TABLE ================= */}
            <Paper
                sx={{
                    borderRadius: 3,
                    border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                }}
            >
                <Box
                    sx={{
                        p: 3,
                        borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <Typography variant="h6" fontWeight={600}>
                        Top Selling Products
                    </Typography>

                    <Button
                        size="small"
                        endIcon={<ArrowRight size={14} />}
                        onClick={() => navigate("/inventory")}
                    >
                        View All
                    </Button>
                </Box>

                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Product</TableCell>
                            <TableCell align="right">Units Sold</TableCell>
                            <TableCell align="right">Revenue</TableCell>
                            <TableCell align="center">Action</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {topProducts.map((product) => (
                            <TableRow key={product.name}>
                                <TableCell>
                                    <Stack direction="row" spacing={2} alignItems="center">
                                        <Avatar
                                            src={`https://api.dicebear.com/7.x/shapes/svg?seed=${product.name}`}
                                        />
                                        <Typography fontWeight={500}>
                                            {product.name}
                                        </Typography>
                                    </Stack>
                                </TableCell>

                                <TableCell align="right">
                                    {product.unitsSold}
                                </TableCell>

                                <TableCell align="right">
                                    ${product.revenue.toLocaleString()}
                                </TableCell>

                                <TableCell align="center">
                                    <IconButton
                                        onClick={() => navigate("/inventory")}
                                    >
                                        <ExternalLink size={16} />
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Paper>
        </Container>
    );
};

export default ReportsView;