import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../slices/authSlice';
import { useLogoutMutation } from '../slices/authApiSlice';
import {
    Box,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    AppBar,
    Toolbar,
    Typography,
    CssBaseline,
    IconButton,
    Avatar,
    Divider,
    useTheme
} from '@mui/material';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
    Home,
    Package as Inventory,
    ShoppingCart,
    Users as People,
    BarChart2 as BarChart,
    Menu as MenuIcon,
    Bell,
    Settings,
    LogOut,
    LayoutGrid
} from 'lucide-react';
import { alpha } from '@mui/material/styles';
import AppBreadcrumb from '../components/common/AppBreadcrumb';

const drawerWidth = 260;

/** Returns a human-readable title from the current pathname */
const getPageTitle = (pathname) => {
    const segment = pathname.split('/').filter(Boolean);
    if (segment.length === 0) return 'Dashboard';
    const map = {
        inventory: 'Inventory',
        orders: 'Orders',
        reports: 'Reports',
        customers: 'Customers',
    };
    return map[segment[0]] ?? segment[0];
};

const DashboardLayout = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [logoutMutation] = useLogoutMutation();
    const location = useLocation();
    const theme = useTheme();
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const userRole = useSelector((state) => state.auth.user?.role);
    const user = useSelector((state) => state.auth.user);

    // Derive display values from the stored user object
    const displayName = user?.name ?? user?.username ?? 'User';
    const initials = displayName
        .split(' ')
        .map((w) => w[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
    const roleLabel =
        userRole === 'admin' ? 'Full Access Control' :
            userRole === 'manager' ? 'Manager Access' :
                userRole === 'staff' ? 'Staff Access' : 'Limited Access';

    // Define Role-Based Access for Sidebar Items
    const menuItems = [
        { text: 'Dashboard', icon: <Home size={20} />, path: '/', roles: ['admin', 'manager', 'staff'] },
        { text: 'Inventory', icon: <Inventory size={20} />, path: '/inventory', roles: ['admin', 'manager'] }, // Staff cannot see Inventory
        { text: 'Orders', icon: <ShoppingCart size={20} />, path: '/orders', roles: ['admin', 'manager', 'staff'] },
        { text: 'Reports', icon: <BarChart size={20} />, path: '/reports', roles: ['admin'] },
        { text: 'Customers', icon: <People size={20} />, path: '/customers', roles: ['admin', 'manager'] },
    ];

    const filteredMenuItems = menuItems.filter(item =>
        !item.roles || item.roles.includes(userRole)
    );

    const drawer = (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: 'background.paper' }}>
            <Toolbar sx={{ px: 3, display: 'flex', alignItems: 'center', mb: 3, mt: 1 }}>
                <Box
                    sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '12px',
                        bgcolor: 'primary.main',
                        mr: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        boxShadow: `0 8px 16px ${alpha(theme.palette.primary.main, 0.3)}`
                    }}
                >
                    <LayoutGrid size={22} />
                </Box>
                <Typography variant="h6" color="text.primary" sx={{ fontWeight: 900, letterSpacing: '-0.03em', fontSize: '1.25rem' }}>
                    INVENTO
                </Typography>
            </Toolbar>

            <List sx={{ px: 2 }}>
                {filteredMenuItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
                            <ListItemButton
                                onClick={() => !item.disabled && navigate(item.path)}
                                selected={isActive}
                                sx={{
                                    borderRadius: '16px',
                                    py: 1.5,
                                    px: 2.5,
                                    color: isActive ? 'text.primary' : 'text.secondary',
                                    bgcolor: isActive ? alpha(theme.palette.primary.main, 0.08) : 'transparent',
                                    position: 'relative',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        bgcolor: alpha(theme.palette.primary.main, 0.04),
                                        color: 'text.primary',
                                        '& .item-icon': { transform: 'scale(1.1)' }
                                    },
                                    '&.Mui-selected': {
                                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                                        '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.15) }
                                    },
                                    ...(isActive && {
                                        '&::before': {
                                            content: '""',
                                            position: 'absolute',
                                            left: -16,
                                            height: '60%',
                                            width: 4,
                                            bgcolor: 'primary.main',
                                            borderRadius: '0 4px 4px 0',
                                            boxShadow: `0 0 10px ${theme.palette.primary.main}`
                                        }
                                    })
                                }}
                            >
                                <ListItemIcon className="item-icon" sx={{
                                    minWidth: 40,
                                    color: isActive ? 'primary.main' : 'inherit',
                                    transition: 'all 0.3s ease'
                                }}>
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText
                                    primary={item.text}
                                    primaryTypographyProps={{
                                        fontSize: '0.95rem',
                                        fontWeight: isActive ? 900 : 600,
                                        letterSpacing: isActive ? '0.01em' : '0'
                                    }}
                                />
                            </ListItemButton>
                        </ListItem>
                    );
                })}
            </List>

            <Box sx={{ flexGrow: 1 }} />

            <Box sx={{ p: 2, mb: 1 }}>
                <Box sx={{
                    p: 2.5,
                    borderRadius: '20px',
                    bgcolor: alpha(theme.palette.background.default, 0.5),
                    border: '1px solid',
                    borderColor: alpha(theme.palette.divider, 0.05)
                }}>
                    <Box display="flex" alignItems="center" gap={1.5} mb={2}>
                        <Avatar sx={{
                            width: 32, height: 32,
                            bgcolor: alpha(theme.palette.secondary.main, 0.2),
                            color: 'secondary.main',
                            fontSize: '0.75rem',
                            fontWeight: 900
                        }}>
                            {initials}
                        </Avatar>
                        <Box overflow="hidden">
                            <Typography variant="caption" sx={{ display: 'block', fontWeight: 900, color: 'text.primary', lineHeight: 1.1 }}>
                                {displayName}
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'text.secondary', opacity: 0.6, fontSize: '0.65rem', textTransform: 'capitalize' }}>
                                {roleLabel}
                            </Typography>
                        </Box>
                    </Box>
                    <Divider sx={{ mb: 1.5, opacity: 0.05 }} />
                    <List disablePadding>
                        <ListItemButton
                            sx={{ borderRadius: '12px', py: 0.75, color: 'error.main' }}
                            onClick={async () => {
                                try { await logoutMutation().unwrap(); }
                                catch (err) { console.error('Logout failed', err); }
                                finally { dispatch(logout()); navigate('/login'); }
                            }}
                        >
                            <ListItemIcon sx={{ minWidth: 32, color: 'inherit' }}><LogOut size={16} /></ListItemIcon>
                            <ListItemText primary="Sign Out" primaryTypographyProps={{ fontSize: '0.8rem', fontWeight: 800 }} />
                        </ListItemButton>
                    </List>
                </Box>
            </Box>
        </Box>
    );

    return (
        <Box sx={{ display: 'flex', bgcolor: theme.palette.background.default, minHeight: '100vh' }}>
            <CssBaseline />
            <AppBar
                position="fixed"
                elevation={0}
                sx={{
                    width: { sm: `calc(100% - ${drawerWidth}px)` },
                    ml: { sm: `${drawerWidth}px` },
                    bgcolor: 'background.default', // Transparent or match bg
                    borderBottom: `1px solid ${theme.palette.divider}`,
                    backdropFilter: 'blur(8px)',
                }}
            >
                <Toolbar>
                    <IconButton
                        color="inherit"
                        aria-label="open drawer"
                        edge="start"
                        onClick={handleDrawerToggle}
                        sx={{ mr: 2, display: { sm: 'none' } }}
                    >
                        <MenuIcon />
                    </IconButton>
                    <Typography
                        variant="subtitle1"
                        fontWeight={800}
                        sx={{ letterSpacing: '-0.01em', flexGrow: 1, display: { xs: 'none', sm: 'block' } }}
                    >
                        {getPageTitle(location.pathname)}
                    </Typography>
                    <Box sx={{ flexGrow: 1, display: { xs: 'block', sm: 'none' } }} />
                    <IconButton color="inherit" sx={{ mr: 2 }}>
                        <Bell />
                    </IconButton>
                    <Avatar sx={{ bgcolor: 'secondary.main', width: 32, height: 32, fontSize: '0.8rem', fontWeight: 900 }}>
                        {initials}
                    </Avatar>
                </Toolbar>
            </AppBar>
            <Box
                component="nav"
                sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
                aria-label="mailbox folders"
            >
                <Drawer
                    variant="temporary"
                    open={mobileOpen}
                    onClose={handleDrawerToggle}
                    ModalProps={{
                        keepMounted: true, // Better open performance on mobile.
                    }}
                    sx={{
                        display: { xs: 'block', sm: 'none' },
                        '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                    }}
                >
                    {drawer}
                </Drawer>
                <Drawer
                    variant="permanent"
                    sx={{
                        display: { xs: 'none', sm: 'block' },
                        '& .MuiDrawer-paper': {
                            boxSizing: 'border-box',
                            width: drawerWidth,
                            borderRight: `1px solid ${theme.palette.divider}`,
                            bgcolor: theme.palette.background.paper
                        },
                    }}
                    open
                >
                    {drawer}
                </Drawer>
            </Box>
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    width: { sm: `calc(100% - ${drawerWidth}px)` },
                    bgcolor: 'background.default'
                }}
            >
                <Toolbar /> {/* Spacer for the fixed AppBar */}
                <AppBreadcrumb />
                <Box sx={{ flexGrow: 1, p: { xs: 2, md: 3, lg: 4 } }}>
                    <Outlet />
                </Box>
            </Box>
        </Box>
    );
};

export default DashboardLayout;
