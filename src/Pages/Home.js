// src/pages/Home.js
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchItems, deleteProduct } from "../store/productSlice";
import { Grid, Box, Container, Typography } from "@mui/material";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const dispatch = useDispatch();
  const { products, status, error } = useSelector((s) => s.products);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (status === "idle") dispatch(fetchItems());
  }, [dispatch, status]);

  const handleDelete = (id) => dispatch(deleteProduct(id));

  const filtered = (products || []).filter((p) =>
    (p?.name ?? "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f4f6f8", // ⭐ Added background color
        py: 4,
      }}
    >
      <Container maxWidth="lg">
        <Box mb={2}>
          <Typography variant="h4" fontWeight="700">
            Amazon Products
          </Typography>
          <Typography color="text.secondary">Browse the product list</Typography>
        </Box>

        {/* Search control */}
        <Box mb={3}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            style={{
              padding: 10,
              width: "100%",
              borderRadius: 8,
              border: "1px solid #ddd",
              background: "#fff",
            }}
          />
        </Box>

        {status === "loading" && <Typography>Loading...</Typography>}
        {status === "failed" && <Typography color="error">{error}</Typography>}

        <Grid container spacing={3}>
          {filtered.map((item, index) => {
            if (index % 2 !== 0) return null;
            const next = filtered[index + 1];
            const d1 = item?.description?.length ?? 1;
            const d2 = next?.description?.length ?? 1;
            const total = d1 + d2 || 1;
            const flex1 = d1 / total;
            const flex2 = d2 / total;

            return (
              <Grid item xs={12} key={item.id}>
                <Box sx={{ display: "flex", gap: 2 }}>
                  <Box sx={{ flex: flex1 }}>
                    <ProductCard
                      product={item}
                      onDelete={() => handleDelete(item.id)}
                    />
                  </Box>

                  {next && (
                    <Box sx={{ flex: flex2 }}>
                      <ProductCard
                        product={next}
                        onDelete={() => handleDelete(next.id)}
                      />
                    </Box>
                  )}
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}
