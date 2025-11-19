// src/components/Navbar.js
import React from "react";
import { AppBar, Toolbar, Typography, Box, Paper, InputBase, IconButton, Button, Badge } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Navbar() {
  const navigate = useNavigate();
  const cartCount = 2; // placeholder, change if you implement cart
  const [search, setSearch] = React.useState("");
  // We will lift search to Home via URL query or shared state if needed later

  return (
    <AppBar position="sticky" color="primary" elevation={4}>
      <Toolbar sx={{ display: "flex", gap: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          Amazon Products
        </Typography>

        <Paper sx={{ display: "flex", alignItems: "center", px: 2, py: 0.5, width: { xs: "45%", md: "40%" }, borderRadius: 3, bgcolor: "white" }}>
          <SearchIcon sx={{ color: "gray", mr: 1 }} />
          <InputBase placeholder="Search products..." fullWidth value={search} onChange={(e) => setSearch(e.target.value)} />
        </Paper>

        <Box sx={{ flexGrow: 1 }} />

        <Button variant="outlined" color="inherit" sx={{ borderColor: "rgba(255,255,255,0.6)", mr: 1 }} onClick={() => navigate("/add")}>
          ADD
        </Button>
        <Button variant="outlined" color="inherit" sx={{ borderColor: "rgba(255,255,255,0.6)", mr: 2 }} onClick={() => navigate("/update/1")}>
          UPDATE
        </Button>

        <IconButton color="inherit"><AddIcon /></IconButton>
        <IconButton color="inherit">
          <Badge badgeContent={cartCount} color="error"><ShoppingCartIcon /></Badge>
        </IconButton>
        <IconButton color="inherit"><AccountCircleIcon /></IconButton>
      </Toolbar>
    </AppBar>
  );
}
