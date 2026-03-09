import React from "react";
import { DataGrid } from "@mui/x-data-grid";
import { alpha, useTheme, Box } from "@mui/material";

const CommonTable = ({
    rows,
    columns,
    loading = false,
    pageSize = 10,
    rowHeight = 72, // better visual height
    boxShadow = "none",
    ...props
}) => {
    const theme = useTheme();

    return (
        <Box
            sx={{
                height: "100%",
                width: "100%",

                "& .MuiDataGrid-root": {
                    border: "none",
                    backgroundColor: "transparent",
                },

                /* HEADER */
                "& .MuiDataGrid-columnHeaders": {
                    backgroundColor: alpha(theme.palette.divider, 0.04),
                    borderBottom: `1px solid ${alpha(theme.palette.divider, 0.15)}`,
                    minHeight: "56px !important",
                    maxHeight: "56px !important",
                },

                "& .MuiDataGrid-columnHeader": {
                    display: "flex",
                    alignItems: "center",
                },

                "& .MuiDataGrid-columnHeaderTitle": {
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    fontSize: "0.75rem",
                    color: theme.palette.text.secondary,
                },

                /* ROW */
                "& .MuiDataGrid-row": {
                    minHeight: `${rowHeight}px !important`,
                    maxHeight: `${rowHeight}px !important`,
                    display: "flex",
                    alignItems: "center",
                    borderBottom: `1px solid ${alpha(theme.palette.divider, 0.08)}`,
                    transition: "background-color 0.2s ease",
                },

                "& .MuiDataGrid-row:hover": {
                    backgroundColor: alpha(theme.palette.primary.main, 0.04),
                },

                /* CELL */
                "& .MuiDataGrid-cell": {
                    display: "flex",
                    alignItems: "center",
                    padding: "0 16px",
                    borderBottom: "none",
                    fontSize: "0.9rem",
                    outline: "none !important",
                },

                "& .MuiDataGrid-cell:focus": {
                    outline: "none",
                },

                "& .MuiDataGrid-cell:focus-within": {
                    outline: "none",
                },

                /* REMOVE COLUMN SEPARATOR */
                "& .MuiDataGrid-columnSeparator": {
                    display: "none",
                },

                /* FOOTER */
                "& .MuiDataGrid-footerContainer": {
                    borderTop: `1px solid ${alpha(theme.palette.divider, 0.15)}`,
                    minHeight: "52px",
                },

                /* SCROLLBAR FIX */
                "& .MuiDataGrid-virtualScroller": {
                    overflowX: "hidden",

                    "&::-webkit-scrollbar": {
                        width: "6px",
                        height: "6px",
                    },

                    "&::-webkit-scrollbar-thumb": {
                        backgroundColor: alpha(theme.palette.divider, 0.2),
                        borderRadius: "10px",
                    },
                },
            }}
        >
            <DataGrid
                rows={rows}
                columns={columns}
                loading={loading}
                rowHeight={rowHeight}
                disableRowSelectionOnClick
                disableColumnMenu
                initialState={{
                    pagination: {
                        paginationModel: { pageSize: pageSize },
                    },
                }}
                pageSizeOptions={[pageSize, pageSize * 2, 50]}
                {...props}
            />
        </Box>
    );
};

export default CommonTable;


// import React from 'react';
// import { DataGrid } from '@mui/x-data-grid';
// import { alpha, useTheme, Box } from '@mui/material';
// import { motion } from 'framer-motion';

// const CommonTable = ({
//     rows,
//     columns,
//     loading = false,
//     pageSize = 10,
//     rowHeight = 90,
//     boxShadow = 'none',
//     ...props
// }) => {
//     const theme = useTheme();

//     return (
//         <Box sx={{
//             height: '100%',
//             width: '100%',
//             '& .MuiDataGrid-root': {
//                 border: 'none',
//                 '& .MuiDataGrid-columnHeaders': {
//                     backgroundColor: alpha(theme.palette.divider, 0.03),
//                     borderBottom: `1px solid ${alpha(theme.palette.divider, 0.05)}`,
//                     color: theme.palette.text.secondary,
//                     textTransform: 'uppercase',
//                     fontWeight: 1000,
//                     letterSpacing: '0.15em',
//                     fontSize: '0.7rem'
//                 },
//                 '& .MuiDataGrid-cell': {
//                     borderBottom: `1px solid ${alpha(theme.palette.divider, 0.03)}`,
//                     display: 'flex',
//                     alignItems: 'center',
//                     '&:focus': { outline: 'none' },
//                     '&:focus-within': { outline: 'none' }
//                 },
//                 '& .MuiDataGrid-row': {
//                     transition: 'background-color 0.2s ease',
//                     '&:hover': {
//                         backgroundColor: alpha(theme.palette.primary.main, 0.02),
//                     }
//                 },
//                 '& .MuiDataGrid-footerContainer': {
//                     borderTop: `1px solid ${alpha(theme.palette.divider, 0.05)}`,
//                 },
//                 '& .MuiDataGrid-columnSeparator': {
//                     display: 'none'
//                 },
//                 '& .MuiDataGrid-virtualScroller': {
//                     '&::-webkit-scrollbar': {
//                         width: '6px',
//                         height: '6px'
//                     },
//                     '&::-webkit-scrollbar-thumb': {
//                         backgroundColor: alpha(theme.palette.divider, 0.1),
//                         borderRadius: '10px'
//                     }
//                 }
//             }
//         }}>
//             <DataGrid
//                 rows={rows}
//                 columns={columns}
//                 loading={loading}
//                 rowHeight={rowHeight}
//                 disableRowSelectionOnClick
//                 initialState={{
//                     pagination: {
//                         paginationModel: { pageSize: pageSize },
//                     },
//                 }}
//                 pageSizeOptions={[pageSize, pageSize * 2, 50]}
//                 {...props}
//             />
//         </Box>
//     );
// };

// export default CommonTable;
