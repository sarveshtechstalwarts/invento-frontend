import React from "react";
import {
    Container,
    Typography,
    TextField,
    Button,
    Stack,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Box,
    IconButton,
    alpha,
    useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import { Eye, EyeOff, Lock, User, ArrowRight } from "lucide-react";

const LoginView = ({
    username,
    role,
    showPassword,
    isLoading,
    onUsernameChange,
    onRoleChange,
    onTogglePassword,
    onSubmit,
}) => {
    const theme = useTheme();

    const inputStyles = {
        borderRadius: "12px",
        bgcolor: alpha(theme.palette.common.white, 0.05),
        height: 56,
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "#0b0b0f",
                px: 2,
            }}
        >
            <Container maxWidth="sm">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <Box
                        sx={{
                            p: 5,
                            borderRadius: "24px",
                            backdropFilter: "blur(30px)",
                            bgcolor: alpha(theme.palette.background.paper, 0.4),
                            border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                            boxShadow: "0 30px 60px rgba(0,0,0,0.6)",
                        }}
                    >
                        {/* Heading */}
                        <Box textAlign="center" mb={4}>
                            <Typography
                                variant="h4"
                                fontWeight={700}
                                color="white"
                                gutterBottom
                            >
                                Welcome Back
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{ opacity: 0.6, color: "white" }}
                            >
                                Please sign in to continue
                            </Typography>
                        </Box>

                        <form onSubmit={onSubmit}>
                            <Stack spacing={3}>
                                {/* Username */}
                                <TextField
                                    label="Username"
                                    fullWidth
                                    value={username}
                                    onChange={onUsernameChange}
                                    InputProps={{
                                        sx: inputStyles,
                                        startAdornment: (
                                            <User
                                                size={18}
                                                style={{ marginRight: 10, opacity: 0.4 }}
                                            />
                                        ),
                                    }}
                                />

                                {/* Password */}
                                <TextField
                                    label="Password"
                                    type={showPassword ? "text" : "password"}
                                    fullWidth
                                    InputProps={{
                                        sx: inputStyles,
                                        startAdornment: (
                                            <Lock
                                                size={18}
                                                style={{ marginRight: 10, opacity: 0.4 }}
                                            />
                                        ),
                                        endAdornment: (
                                            <IconButton onClick={onTogglePassword}>
                                                {showPassword ? (
                                                    <EyeOff size={18} />
                                                ) : (
                                                    <Eye size={18} />
                                                )}
                                            </IconButton>
                                        ),
                                    }}
                                />

                                {/* Role */}
                                <FormControl fullWidth>
                                    <InputLabel>Role</InputLabel>
                                    <Select
                                        value={role}
                                        label="Role"
                                        onChange={onRoleChange}
                                        sx={inputStyles}
                                    >
                                        <MenuItem value="admin">Administrator</MenuItem>
                                        <MenuItem value="manager">Manager</MenuItem>
                                        <MenuItem value="staff">Staff</MenuItem>
                                    </Select>
                                </FormControl>

                                {/* Button */}
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <Button
                                        type="submit"
                                        variant="contained"
                                        fullWidth
                                        disabled={isLoading}
                                        endIcon={<ArrowRight size={18} />}
                                        sx={{
                                            height: 56,
                                            borderRadius: "12px",
                                            fontWeight: 600,
                                            fontSize: "1rem",
                                            mt: 1,
                                        }}
                                    >
                                        {isLoading ? "Signing In..." : "Sign In"}
                                    </Button>
                                </motion.div>
                            </Stack>
                        </form>
                    </Box>
                </motion.div>
            </Container>
        </Box>
    );
};

export default LoginView;