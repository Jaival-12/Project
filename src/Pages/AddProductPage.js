// src/pages/AddProductPage.js
import React, { useState } from "react";
import { Container, Box, TextField, Button, Typography } from "@mui/material";
import { useDispatch } from "react-redux";
import { addProduct } from "../store/productSlice";
import { useNavigate } from "react-router-dom";

export default function AddProductPage() {
  const [form, setForm] = useState({ name: "", shortdescription: "", description: "", price: "", rating: 0 });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await dispatch(addProduct(form));
    navigate("/");
  };

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Typography variant="h5" mb={2}>Add Product</Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: "grid", gap: 2 }}>
        <TextField label="Name" required value={form.name} onChange={handleChange("name")} />
        <TextField label="Short description" value={form.shortdescription} onChange={handleChange("shortdescription")} />
        <TextField label="Description" multiline rows={4} value={form.description} onChange={handleChange("description")} />
        <TextField label="Price (numbers or string)" value={form.price} onChange={handleChange("price")} />
        <TextField label="Rating (0-5)" value={form.rating} onChange={handleChange("rating")} />
        <Box sx={{ display: "flex", gap: 2 }}>
          <Button type="submit" variant="contained">Add</Button>
          <Button variant="outlined" onClick={() => navigate("/")}>Cancel</Button>
        </Box>
      </Box>
    </Container>
  );
}
