import React from 'react';
import { useLocation, useParams, Link as RouterLink } from 'react-router-dom';
import { Breadcrumbs, Typography, Box, alpha, useTheme } from '@mui/material';
import { ChevronRight } from 'lucide-react';

/**
 * Route → breadcrumb label map.
 * Dynamic segments (e.g. :id, :customerName) are resolved at runtime.
 */
const ROUTE_LABELS = {
    '': 'Dashboard',
    inventory: 'Inventory',
    orders: 'Orders',
    reports: 'Reports',
    customers: 'Customers',
};

/**
 * Build breadcrumb segments from the current pathname.
 * e.g.  /customers/John%20Doe  →  [ Dashboard, Customers, John Doe ]
 *       /orders/42             →  [ Dashboard, Orders, Order #42 ]
 */
function buildCrumbs(pathname) {
    const parts = pathname.split('/').filter(Boolean); // remove empty strings

    const crumbs = [{ label: 'Dashboard', path: '/', isLast: false }];

    parts.forEach((part, index) => {
        const path = '/' + parts.slice(0, index + 1).join('/');
        const isLast = index === parts.length - 1;
        const known = ROUTE_LABELS[part];

        if (known) {
            crumbs.push({ label: known, path, isLast });
        } else {
            // Dynamic segment — try to make it human-readable
            const decodedPart = decodeURIComponent(part);
            // If it looks like an ID (all digits), format it as "Order #42"
            const label = /^\d+$/.test(decodedPart)
                ? `Order #${decodedPart}`
                : decodedPart;
            crumbs.push({ label, path, isLast });
        }
    });

    // Mark the true last item
    if (crumbs.length > 0) {
        crumbs[crumbs.length - 1].isLast = true;
    }

    return crumbs;
}

const AppBreadcrumb = () => {
    const location = useLocation();
    const theme = useTheme();

    const crumbs = buildCrumbs(location.pathname);

    // Don't show breadcrumb on the root dashboard page
    if (crumbs.length <= 1) return null;

    return (
        <Box
            sx={{
                px: { xs: 2, md: 3, lg: 4 },
                py: 1.5,
                borderBottom: `1px solid ${alpha(theme.palette.divider, 0.06)}`,
                bgcolor: alpha(theme.palette.background.paper, 0.3),
                backdropFilter: 'blur(8px)',
            }}
        >
            <Breadcrumbs
                separator={
                    <ChevronRight
                        size={14}
                        style={{ color: alpha(theme.palette.text.secondary, 0.4), flexShrink: 0 }}
                    />
                }
                aria-label="breadcrumb"
                sx={{
                    '& .MuiBreadcrumbs-ol': { flexWrap: 'nowrap', alignItems: 'center' },
                    '& .MuiBreadcrumbs-separator': { mx: 0.5 },
                }}
            >
                {crumbs.map((crumb, index) => {
                    if (crumb.isLast) {
                        return (
                            <Typography
                                key={index}
                                variant="caption"
                                fontWeight={800}
                                color="text.primary"
                                sx={{ letterSpacing: '0.01em', whiteSpace: 'nowrap' }}
                            >
                                {crumb.label}
                            </Typography>
                        );
                    }

                    return (
                        <RouterLink
                            key={index}
                            to={crumb.path}
                            style={{ textDecoration: 'none' }}
                        >
                            <Typography
                                variant="caption"
                                fontWeight={700}
                                sx={{
                                    color: alpha(theme.palette.text.secondary, 0.55),
                                    whiteSpace: 'nowrap',
                                    transition: 'color 0.2s ease',
                                    '&:hover': { color: theme.palette.primary.main },
                                }}
                            >
                                {crumb.label}
                            </Typography>
                        </RouterLink>
                    );
                })}
            </Breadcrumbs>
        </Box>
    );
};

export default AppBreadcrumb;
