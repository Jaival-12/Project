// src/store/productSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API = "http://localhost:3000/products";

export const fetchItems = createAsyncThunk("products/fetch", async () => {
  const res = await fetch(API);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
});

export const addProduct = createAsyncThunk("products/add", async (payload) => {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to add product");
  return res.json();
});

export const updateProduct = createAsyncThunk("products/update", async ({ id, data }) => {
  const res = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update product");
  return res.json();
});

export const deleteProduct = createAsyncThunk("products/delete", async (id) => {
  const res = await fetch(`${API}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete product");
  return id;
});

const slice = createSlice({
  name: "products",
  initialState: { products: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchItems.pending, (s) => { s.status = "loading"; })
      .addCase(fetchItems.fulfilled, (s, a) => { s.status = "succeeded"; s.products = a.payload; })
      .addCase(fetchItems.rejected, (s, a) => { s.status = "failed"; s.error = a.error.message; })

      .addCase(addProduct.fulfilled, (s, a) => { s.products.push(a.payload); })
      .addCase(updateProduct.fulfilled, (s, a) => {
        s.products = s.products.map((p) => (p.id === a.payload.id ? a.payload : p));
      })
      .addCase(deleteProduct.fulfilled, (s, a) => {
        s.products = s.products.filter((p) => p.id !== a.payload);
      });
  },
});

export default slice.reducer;
