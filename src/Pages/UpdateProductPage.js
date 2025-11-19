// src/pages/UpdateProductPage.js
import React, { useState, useEffect } from "react";
import { Container, Box, TextField, Button, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { updateProduct, fetchItems } from "../store/productSlice";
import { useNavigate, useParams } from "react-router-dom";

export default function UpdateProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { products } = useSelector((s) => s.products);
  const product = (products || []).find((p) => String(p.id) === String(id)) || {};

  const [form, setForm] = useState({ name: "", shortdescription: "", description: "", price: "", rating: 0 });

  useEffect(() => {
    if (!products.length) dispatch(fetchItems());
  }, [dispatch, products.length]);

  useEffect(() => {
    if (product) setForm({
      name: product.name || "",
      shortdescription: product.shortdescription || "",
      description: product.description || "",
      price: product.price || "",
      rating: product.rating || 0,
    });
  }, [product]);

  const handleChange = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await dispatch(updateProduct({ id, data: form }));
    navigate("/");
  };

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Typography variant="h5" mb={2}>Update Product</Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: "grid", gap: 2 }}>
        <TextField label="Name" required value={form.name} onChange={handleChange("name")} />
        <TextField label="Short description" value={form.shortdescription} onChange={handleChange("shortdescription")} />
        <TextField label="Description" multiline rows={4} value={form.description} onChange={handleChange("description")} />
        <TextField label="Price" value={form.price} onChange={handleChange("price")} />
        <TextField label="Rating" value={form.rating} onChange={handleChange("rating")} />
        <Box sx={{ display: "flex", gap: 2 }}>
          <Button type="submit" variant="contained">Save</Button>
          <Button variant="outlined" onClick={() => navigate("/")}>Cancel</Button>
        </Box>
      </Box>
    </Container>
  );
}
