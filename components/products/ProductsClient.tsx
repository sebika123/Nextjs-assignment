"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Box,
  Container,
  Typography,
  TextField,
  InputAdornment,
  Button,
  ButtonGroup,
  Chip,
  Paper,
  Slider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider,
  Stack,
  Grid,
  Collapse,
  IconButton,
  Tooltip,
  Badge,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import SortIcon from "@mui/icons-material/Sort";
import CloseIcon from "@mui/icons-material/Close";
import TuneIcon from "@mui/icons-material/Tune";
import { Product, ProductsPageSearchParams } from "@/lib/types";
import { ProductCard } from "./ProductCard";
import { Pagination } from "@/components/ui/Pagination";

const PER_PAGE = 8;

interface ProductsClientProps {
  products: Product[];
  categories: string[];
  initialSearchParams: ProductsPageSearchParams;
}

export function ProductsClient({
  products,
  categories,
  initialSearchParams,
}: ProductsClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const priceBounds = useMemo(() => {
    const prices = products.map((p) => p.price);
    return [
      Math.floor(Math.min(...prices)),
      Math.ceil(Math.max(...prices)),
    ] as [number, number];
  }, [products]);

  const [search, setSearch] = useState(initialSearchParams.search ?? "");
  const [category, setCategory] = useState(initialSearchParams.category ?? "");
  const [priceRange, setPriceRange] = useState<[number, number]>([
    initialSearchParams.minPrice
      ? Number(initialSearchParams.minPrice)
      : priceBounds[0],
    initialSearchParams.maxPrice
      ? Number(initialSearchParams.maxPrice)
      : priceBounds[1],
  ]);
  const [sort, setSort] = useState<"asc" | "desc">(
    initialSearchParams.sort ?? "asc"
  );
  const [page, setPage] = useState(Number(initialSearchParams.page ?? 1));
  const [filtersOpen, setFiltersOpen] = useState(false);

  const updateUrl = useCallback(
    (updates: Record<string, string | undefined>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([k, v]) => {
        if (v) params.set(k, v);
        else params.delete(k);
      });
      router.replace(`/products?${params.toString()}`, { scroll: false });
    },
    [router, searchParams]
  );

  // Client-side filtering
  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchSearch =
        !search ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase());
      const matchCat = !category || p.category === category;
      const matchPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
      return matchSearch && matchCat && matchPrice;
    });
  }, [products, search, category, priceRange]);

  // Reset page on filter change
  useEffect(() => {
    setPage(1);
  }, [search, category, priceRange]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  function handleSortToggle() {
    const newSort = sort === "asc" ? "desc" : "asc";
    setSort(newSort);
    router.push(`/products?sort=${newSort}`);
  }

  function handlePageChange(p: number) {
    setPage(p);
    updateUrl({ page: p.toString() });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleSearchChange(val: string) {
    setSearch(val);
    updateUrl({ search: val || undefined });
  }

  function handleCategoryChange(val: string) {
    setCategory(val);
    updateUrl({ category: val || undefined });
  }

  function handlePriceCommit(_: Event, val: number | number[]) {
    const range = val as [number, number];
    updateUrl({
      minPrice: range[0] !== priceBounds[0] ? String(range[0]) : undefined,
      maxPrice: range[1] !== priceBounds[1] ? String(range[1]) : undefined,
    });
  }

  function clearFilters() {
    setSearch("");
    setCategory("");
    setPriceRange(priceBounds);
    router.replace("/products");
  }

  const activeFilterCount = [
    !!search,
    !!category,
    priceRange[0] > priceBounds[0] || priceRange[1] < priceBounds[1],
  ].filter(Boolean).length;

  return (
    <Container maxWidth="xl" sx={{ py: 5 }}>
      {/* Page header */}
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h3"
          fontWeight={800}
          gutterBottom
          sx={{ letterSpacing: "-1px" }}
        >
          All Products
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {filtered.length} of {products.length} products
        </Typography>
      </Box>

      {/* Controls */}
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 3 }}>
        {/* Search */}
        <TextField
          placeholder="Search products..."
          value={search}
          onChange={(e) => handleSearchChange(e.target.value)}
          size="small"
          sx={{ flex: 1 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" fontSize="small" />
              </InputAdornment>
            ),
            endAdornment: search ? (
              <InputAdornment position="end">
                <IconButton size="small" onClick={() => handleSearchChange("")}>
                  <CloseIcon fontSize="small" />
                </IconButton>
              </InputAdornment>
            ) : null,
            sx: { borderRadius: 3 },
          }}
        />

        {/* Sort button */}
        <Button
          variant="outlined"
          startIcon={<SortIcon />}
          onClick={handleSortToggle}
          sx={{ borderRadius: 3, whiteSpace: "nowrap" }}
        >
          Price: {sort === "asc" ? "Low → High" : "High → Low"}
        </Button>

        {/* Filter  */}

        <Button
          variant={
            filtersOpen || activeFilterCount > 0 ? "contained" : "outlined"
          }
          startIcon={<TuneIcon />}
          onClick={() => setFiltersOpen(!filtersOpen)}
          sx={{ borderRadius: 3 }}
        >
          Filters
        </Button>
      </Stack>

      {/* Filter panel */}
      <Collapse in={filtersOpen}>
        <Paper
          elevation={0}
          sx={{
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 3,
            p: 3,
            mb: 3,
          }}
        >
          <Grid container spacing={4} alignItems="flex-start">
            {/* Category */}
            <Grid item xs={12} md={5}>
              <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                Category
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                <Chip
                  label="All"
                  onClick={() => handleCategoryChange("")}
                  color={!category ? "primary" : "default"}
                  variant={!category ? "filled" : "outlined"}
                  sx={{ fontWeight: 600 }}
                />
                {categories.map((cat) => (
                  <Chip
                    key={cat}
                    label={cat}
                    onClick={() => handleCategoryChange(cat)}
                    color={category === cat ? "primary" : "default"}
                    variant={category === cat ? "filled" : "outlined"}
                    sx={{ fontWeight: 500, textTransform: "capitalize" }}
                  />
                ))}
              </Box>
            </Grid>

            <Grid
              item
              xs={12}
              md={1}
              sx={{ display: { xs: "none", md: "block" } }}
            >
              <Divider orientation="vertical" sx={{ height: 100 }} />
            </Grid>

            {/* Price range */}
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                Price Range: ${priceRange[0]} — ${priceRange[1]}
              </Typography>
              <Box sx={{ px: 1, pt: 1 }}>
                <Slider
                  value={priceRange}
                  onChange={(_, val) => setPriceRange(val as [number, number])}
                  onChangeCommitted={handlePriceCommit}
                  min={priceBounds[0]}
                  max={priceBounds[1]}
                  valueLabelDisplay="auto"
                  valueLabelFormat={(v) => `$${v}`}
                  sx={{ color: "primary.main" }}
                />
              </Box>
            </Grid>
          </Grid>

          {activeFilterCount > 0 && (
            <>
              <Divider sx={{ my: 2 }} />
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  Showing {filtered.length} of {products.length} products
                </Typography>
                <Button
                  size="small"
                  color="error"
                  startIcon={<CloseIcon />}
                  onClick={clearFilters}
                >
                  Clear all filters
                </Button>
              </Box>
            </>
          )}
        </Paper>
      </Collapse>

      {/* Active filter chips */}
      {activeFilterCount > 0 && !filtersOpen && (
        <Stack
          direction="row"
          spacing={1}
          sx={{ mb: 3, flexWrap: "wrap", gap: 1 }}
        >
          {search && (
            <Chip
              label={`Search: "${search}"`}
              onDelete={() => handleSearchChange("")}
              size="small"
              color="primary"
              variant="outlined"
            />
          )}
          {category && (
            <Chip
              label={`Category: ${category}`}
              onDelete={() => handleCategoryChange("")}
              size="small"
              color="primary"
              variant="outlined"
              sx={{ textTransform: "capitalize" }}
            />
          )}
          {(priceRange[0] > priceBounds[0] ||
            priceRange[1] < priceBounds[1]) && (
            <Chip
              label={`Price: $${priceRange[0]} – $${priceRange[1]}`}
              onDelete={() => {
                setPriceRange(priceBounds);
                updateUrl({ minPrice: undefined, maxPrice: undefined });
              }}
              size="small"
              color="primary"
              variant="outlined"
            />
          )}
        </Stack>
      )}

      {/* Product Grid */}
      {paginated.length === 0 ? (
        <Box sx={{ textAlign: "center", py: 15 }}>
          <Typography variant="h5" fontWeight={600} gutterBottom>
            No products found
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Try adjusting your search or filters
          </Typography>
          <Button
            variant="contained"
            onClick={clearFilters}
            sx={{ borderRadius: 3 }}
          >
            Clear Filters
          </Button>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {paginated.map((product) => (
            <Grid item key={product.id} xs={12} sm={6} md={4} lg={3}>
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      )}

      {/* Pagination */}
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </Container>
  );
}
