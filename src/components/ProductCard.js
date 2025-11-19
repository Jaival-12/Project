import React from "react";
import {
    Card,
    CardContent,
    Typography,
    IconButton,
    Box
} from "@mui/material";

import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

const ProductCard = ({ product, onDelete }) => {
    if (!product) {
        return (
            <Card sx={{ borderRadius: 3, p: 2 }}>
                <Typography color="error">Invalid product data</Typography>
            </Card>
        );
    }

    const {
        id,
        name = "Unnamed Product",
        shortdescription = "",
        description = "",
        price = 0
    } = product;

    return (
        <Card
            sx={{
                borderRadius: "18px",
                boxShadow: "0px 4px 18px rgba(0,0,0,0.1)",
                bgcolor: "linear-gradient(135deg, #ffffff 0%, #f7f7f7 100%)",
                p: 1,
                overflow: "hidden",
                transition: "0.3s ease",
                "&:hover": {
                    transform: "scale(1.02)",
                    boxShadow: "0px 6px 22px rgba(0,0,0,0.15)"
                }
            }}
        >
            <CardContent>
                <Typography variant="h6" fontWeight={700}>
                    {name}
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 1, fontWeight: 500 }}
                >
                    {shortdescription}
                </Typography>

                <Typography
                    variant="body2"
                    sx={{ mt: 1, color: "#444", lineHeight: 1.5 }}
                >
                    {description}
                </Typography>

                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        mt: 3,
                        alignItems: "center"
                    }}
                >
                    <Typography
                        variant="h6"
                        sx={{ fontWeight: 700, color: "#0c0c0dff" }}
                    >
                        ₹{price}
                    </Typography>

                    <IconButton
                        color="error"
                        onClick={() => onDelete(id)}
                        sx={{
                            bgcolor: "#ffe6e6",
                            "&:hover": { bgcolor: "#ffcccc" }
                        }}
                    >
                        <DeleteOutlineIcon />
                    </IconButton>
                </Box>
            </CardContent>
        </Card>
    );
};

export default ProductCard;
