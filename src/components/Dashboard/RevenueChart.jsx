import React from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import { alpha, useTheme, Box, Paper, Typography } from '@mui/material';

const CustomTooltip = ({ active, payload, label }) => {
    const theme = useTheme();
    if (!active || !payload?.length) return null;
    return (
        <Paper
            sx={{
                p: 2,
                borderRadius: '16px',
                bgcolor: alpha(theme.palette.background.paper, 0.92),
                backdropFilter: 'blur(12px)',
                border: `1px solid ${alpha(theme.palette.divider, 0.12)}`,
                boxShadow: '0 16px 40px rgba(0,0,0,0.35)',
                minWidth: 130,
            }}
        >
            <Typography
                variant="caption"
                fontWeight={800}
                sx={{ color: 'text.secondary', opacity: 0.6, display: 'block', mb: 0.5, letterSpacing: '0.05em' }}
            >
                {label}
            </Typography>
            <Typography
                variant="h6"
                fontWeight={900}
                sx={{ color: theme.palette.primary.main, letterSpacing: '-0.02em' }}
            >
                ₹{Number(payload[0].value).toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </Typography>
        </Paper>
    );
};

const RevenueChart = ({ data }) => {
    const theme = useTheme();

    return (
        <Box sx={{ width: '100%', height: '100%', minHeight: 320 }}>
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 16, right: 8, left: -8, bottom: 0 }}>
                    <defs>
                        <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={theme.palette.primary.main} stopOpacity={0.35} />
                            <stop offset="90%" stopColor={theme.palette.primary.main} stopOpacity={0} />
                        </linearGradient>
                    </defs>

                    <CartesianGrid
                        strokeDasharray="5 5"
                        vertical={false}
                        stroke={alpha(theme.palette.divider, 0.06)}
                    />

                    <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: theme.palette.text.secondary, fontSize: 12, fontWeight: 700 }}
                        dy={12}
                    />

                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: theme.palette.text.secondary, fontSize: 11, fontWeight: 700 }}
                        tickFormatter={(val) =>
                            val >= 1000 ? `₹${(val / 1000).toFixed(0)}k` : `₹${val}`
                        }
                        width={55}
                    />

                    <Tooltip
                        content={<CustomTooltip />}
                        cursor={{
                            stroke: alpha(theme.palette.primary.main, 0.15),
                            strokeWidth: 2,
                            strokeDasharray: '4 4',
                        }}
                    />

                    <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke={theme.palette.primary.main}
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#revGrad)"
                        dot={false}
                        activeDot={{
                            r: 6,
                            fill: theme.palette.primary.main,
                            stroke: theme.palette.background.paper,
                            strokeWidth: 3,
                        }}
                        animationDuration={1800}
                        animationEasing="ease-in-out"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </Box>
    );
};

export default RevenueChart;
