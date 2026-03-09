import React from "react";
import { Paper, Box, Typography, alpha, useTheme } from "@mui/material";

const SectionCard = ({
    title,
    subtitle,
    headerAction,
    children,
    height = "100%",
    noPadding = false,
}) => {
    const theme = useTheme();

    return (
        <Paper
            sx={{
                height: height,
                display: "flex",
                flexDirection: "column",
                borderRadius: 3,
                bgcolor: "background.paper",
                border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                overflow: "hidden",
            }}
        >
            {/* Header */}
            <Box
                sx={{
                    px: 3,
                    py: 2,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderBottom: `1px solid ${alpha(theme.palette.divider, 0.08)}`,
                }}
            >
                <Box>
                    <Typography variant="h6" fontWeight={600}>
                        {title}
                    </Typography>
                    {subtitle && (
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mt: 0.3 }}
                        >
                            {subtitle}
                        </Typography>
                    )}
                </Box>

                {headerAction && <Box>{headerAction}</Box>}
            </Box>

            {/* Body */}
            <Box
                sx={{
                    flexGrow: 1,
                    px: noPadding ? 0 : 3,
                    py: noPadding ? 0 : 3,
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                {children}
            </Box>
        </Paper>
    );
};

export default SectionCard;