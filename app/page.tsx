import Link from "next/link";
import Image from "next/image";
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Paper,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import SecurityIcon from "@mui/icons-material/Security";
import HeadsetMicIcon from "@mui/icons-material/HeadsetMic";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import { getAllProducts } from "@/lib/api";
import { ProductCard } from "@/components/products/ProductCard";

const categoryCards = [
  { name: "electronics", label: "Electronics", color: "#1565C0" },
  { name: "jewelery", label: "Jewelery", color: "#6A1B9A" },
  {
    name: "men's clothing",

    label: "Men's Clothing",
    color: "#2E7D32",
  },
  {
    name: "women's clothing",

    label: "Women's Clothing",
    color: "#C62828",
  },
];

const features = [
  {
    icon: <LocalShippingIcon />,
    title: "Free Shipping",
    desc: "On orders over $50",
  },
  {
    icon: <AutorenewIcon />,
    title: "Easy Returns",
    desc: "30-day return policy",
  },
  {
    icon: <SecurityIcon />,
    title: "Secure Checkout",
    desc: "256-bit SSL encryption",
  },
  {
    icon: <HeadsetMicIcon />,
    title: "24/7 Support",
    desc: "We're always here to help",
  },
];

export default async function HomePage() {
  const { data: products } = await getAllProducts();
  const featured = products?.slice(0, 4) ?? [];

  return (
    <Box>
      {/* Hero */}
      <Box
        sx={{
          bgcolor: "primary.main",
          color: "white",
          minHeight: "85vh",
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative circles */}
        <Box
          sx={{
            position: "absolute",
            width: 600,
            height: 600,
            borderRadius: "50%",
            bgcolor: "primary.dark",
            opacity: 0.4,
            right: -100,
            top: -100,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            width: 300,
            height: 300,
            borderRadius: "50%",
            bgcolor: "secondary.main",
            opacity: 0.2,
            right: 100,
            bottom: -50,
          }}
        />

        <Container
          maxWidth="xl"
          sx={{ position: "relative", zIndex: 1, py: 10 }}
        >
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Chip
                label="New Collection 2024"
                size="small"
                sx={{
                  bgcolor: "rgba(255,255,255,0.15)",
                  color: "white",
                  fontWeight: 600,
                  mb: 3,
                  backdropFilter: "blur(4px)",
                }}
              />
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: "3rem", md: "4.5rem", lg: "5.5rem" },
                  fontWeight: 900,
                  lineHeight: 1.05,
                  letterSpacing: "-2px",
                  mb: 3,
                }}
              >
                Shop
                <Box component="span" sx={{ color: "secondary.light" }}>
                  {" "}
                  Smarter,
                </Box>
                <br />
                Live Better
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  opacity: 0.8,
                  fontWeight: 400,
                  mb: 5,
                  maxWidth: 480,
                  lineHeight: 1.7,
                }}
              >
                Discover a curated collection of premium products across
                fashion, electronics, and more — all at unbeatable prices.
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <Button
                  component={Link}
                  href="/products"
                  variant="contained"
                  color="secondary"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{ px: 4, py: 1.75, borderRadius: 3, fontSize: "1rem" }}
                >
                  Shop Now
                </Button>
                <Button
                  component={Link}
                  href="/products?category=electronics"
                  variant="outlined"
                  size="large"
                  sx={{
                    px: 4,
                    py: 1.75,
                    borderRadius: 3,
                    fontSize: "1rem",
                    color: "white",
                    borderColor: "rgba(255,255,255,0.4)",
                    "&:hover": {
                      borderColor: "white",
                      bgcolor: "rgba(255,255,255,0.1)",
                    },
                  }}
                >
                  View Electronics
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features bar */}
      <Box sx={{ bgcolor: "grey.900", color: "white", py: 3 }}>
        <Container maxWidth="xl">
          <Grid container spacing={2} justifyContent="center">
            {features.map((f) => (
              <Grid item xs={6} md={3} key={f.title}>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                  <Box sx={{ color: "secondary.light" }}>{f.icon}</Box>
                  <Box>
                    <Typography variant="body2" fontWeight={700}>
                      {f.title}
                    </Typography>
                    <Typography variant="caption" sx={{ opacity: 0.6 }}>
                      {f.desc}
                    </Typography>
                  </Box>
                </Stack>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Categories */}
      <Container maxWidth="xl" sx={{ py: 10 }}>
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Typography
            variant="h3"
            fontWeight={800}
            gutterBottom
            sx={{ letterSpacing: "-1px" }}
          >
            Shop by Category
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Browse our top categories
          </Typography>
        </Box>
        <Grid container spacing={3}>
          {categoryCards.map((cat) => (
            <Grid item xs={12} sm={6} md={3} key={cat.name}>
              <Card
                component={Link}
                href={`/products?category=${cat.name}`}
                sx={{
                  textDecoration: "none",
                  bgcolor: cat.color,
                  color: "#000",
                  borderRadius: 4,
                  border: "none",
                  transition: "all 0.25s ease",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: `0 20px 40px ${cat.color}44`,
                  },
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    {cat.label}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.75 }}>
                    Shop now
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Featured */}
      {featured.length > 0 && (
        <Box sx={{ bgcolor: "grey.50", py: 10 }}>
          <Container maxWidth="xl">
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                mb: 6,
              }}
            >
              <Box>
                <Typography
                  variant="h3"
                  fontWeight={800}
                  sx={{ letterSpacing: "-1px" }}
                >
                  Featured Picks
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Hand-selected for you
                </Typography>
              </Box>
              <Button
                component={Link}
                href="/products"
                endIcon={<ArrowForwardIcon />}
                sx={{ borderRadius: 3 }}
              >
                View All
              </Button>
            </Box>
            <Grid container spacing={3}>
              {featured.map((product) => (
                <Grid item key={product.id} xs={12} sm={6} md={3}>
                  <ProductCard product={product} />
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>
      )}

      {/* CTA */}
      <Box sx={{ bgcolor: "primary.main", color: "white", py: 12 }}>
        <Container maxWidth="md" sx={{ textAlign: "center" }}>
          <Typography
            variant="h3"
            fontWeight={900}
            gutterBottom
            sx={{ letterSpacing: "-1px" }}
          >
            Ready to start shopping?
          </Typography>
          <Typography
            variant="h6"
            sx={{ opacity: 0.8, mb: 5, fontWeight: 400 }}
          >
            Thousands of products waiting for you. Start exploring now.
          </Typography>
          <Button
            component={Link}
            href="/products"
            variant="contained"
            color="secondary"
            size="large"
            endIcon={<ArrowForwardIcon />}
            sx={{
              px: 6,
              py: 2,
              borderRadius: 3,
              fontSize: "1.1rem",
              fontWeight: 700,
            }}
          >
            Explore All Products
          </Button>
        </Container>
      </Box>
    </Box>
  );
}
