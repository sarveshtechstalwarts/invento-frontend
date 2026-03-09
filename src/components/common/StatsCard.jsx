import React from 'react';
import { Card, Typography, Box, alpha, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatsCard = ({ title, value, icon, color, trend, trendValue, delay = 0, onClick }) => {
    const theme = useTheme();
    const isPositive = trend === 'up';

    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay, ease: [0.23, 1, 0.32, 1] }}
            style={{ width: '100%', height: '100%' }}
        >
            <Card
                onClick={onClick}
                sx={{
                    height: '100%',
                    minHeight: 175,
                    width: '100%',
                    p: 3,
                    bgcolor: 'background.paper',
                    borderRadius: '24px',
                    border: '1px solid',
                    borderColor: alpha(theme.palette.divider, 0.08),
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: 'none',
                    position: 'relative',
                    overflow: 'hidden',
                    cursor: onClick ? 'pointer' : 'default',
                    transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': onClick ? {
                        borderColor: alpha(color, 0.3),
                        transform: 'translateY(-5px)',
                        boxShadow: `0 20px 40px -20px ${alpha(color, 0.25)}`,
                        '& .icon-wrapper': {
                            bgcolor: alpha(color, 0.15),
                            transform: 'scale(1.1) rotate(-5deg)'
                        },
                        '& .accent-line': { height: '6px', opacity: 0.7 }
                    } : {}
                }}
            >
                <Box>
                    <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                        <Box
                            className="icon-wrapper"
                            sx={{
                                p: 1.25,
                                borderRadius: '14px',
                                bgcolor: alpha(color, 0.1),
                                color: color,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                transition: 'all 0.35s ease',
                                border: `1px solid ${alpha(color, 0.08)}`
                            }}
                        >
                            {React.cloneElement(icon, { size: 22 })}
                        </Box>

                        <Box sx={{ minHeight: 26 }}>
                            {trendValue && (
                                <Box sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 0.4,
                                    color: isPositive ? 'success.main' : 'error.main',
                                    fontWeight: 800,
                                    fontSize: '0.72rem',
                                    bgcolor: alpha(isPositive ? theme.palette.success.main : theme.palette.error.main, 0.1),
                                    px: 1.1,
                                    py: 0.4,
                                    borderRadius: '8px'
                                }}>
                                    {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                                    {trendValue}
                                </Box>
                            )}
                        </Box>
                    </Box>

                    <Typography
                        variant="caption"
                        sx={{
                            color: 'text.secondary',
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            letterSpacing: '0.12em',
                            display: 'block',
                            mb: 0.5,
                            opacity: 0.5,
                            fontSize: '0.65rem'
                        }}
                    >
                        {title}
                    </Typography>
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 900,
                            letterSpacing: '-0.03em',
                            color: 'text.primary',
                            lineHeight: 1.1
                        }}
                    >
                        {value}
                    </Typography>
                </Box>

                {/* Accent bar */}
                <Box
                    className="accent-line"
                    sx={{
                        position: 'absolute',
                        bottom: 0, left: 0,
                        width: '100%', height: '3px',
                        bgcolor: color,
                        opacity: 0.25,
                        transition: 'all 0.35s ease'
                    }}
                />
            </Card>
        </motion.div>
    );
};

export default StatsCard;
