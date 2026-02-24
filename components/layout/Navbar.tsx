"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Button,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  Avatar,
  Tooltip,
  useMediaQuery,
  useTheme,
  Chip,
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import MenuIcon from "@mui/icons-material/Menu";
import LogoutIcon from "@mui/icons-material/Logout";
import LoginIcon from "@mui/icons-material/Login";
import StorefrontIcon from "@mui/icons-material/Storefront";
import CloseIcon from "@mui/icons-material/Close";
import { useAppDispatch, useCartCount, useAuth } from "@/lib/hooks";
import { toggleCart } from "@/lib/store/cartSlice";
import { logout } from "@/lib/store/authSlice";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/cart", label: "Cart" },
];

export function Navbar() {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const cartCount = useCartCount();
  const { user } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleCartToggle() {
    dispatch(toggleCart());
  }

  function handleLogout() {
    dispatch(logout());
    router.push("/");
  }

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: "rgba(255,255,255,0.95)",
          color: "text.primary",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Toolbar
          sx={{
            maxWidth: 1280,
            width: "100%",
            mx: "auto",
            px: { xs: 2, md: 3 },
          }}
        >
          {/* Logo */}
          <Box
            component={Link}
            href="/"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              textDecoration: "none",
              color: "primary.main",
              mr: 4,
            }}
          >
            <StorefrontIcon />
            <Typography variant="h6" fontWeight={800} letterSpacing="-0.5px">
              EcommerceSite
            </Typography>
          </Box>

          {/* Desktop Nav */}
          {!isMobile && (
            <Box sx={{ display: "flex", gap: 0.5, flex: 1 }}>
              {navLinks.map((link) => (
                <Button
                  key={link.href}
                  component={Link}
                  href={link.href}
                  variant="text"
                  sx={{
                    color:
                      pathname === link.href
                        ? "primary.main"
                        : "text.secondary",
                    fontWeight: pathname === link.href ? 700 : 500,
                    bgcolor:
                      pathname === link.href
                        ? "primary.main" + "14"
                        : "transparent",
                    "&:hover": { bgcolor: "grey.100", transform: "none" },
                    borderRadius: 2,
                  }}
                >
                  {link.label}
                </Button>
              ))}
            </Box>
          )}

          <Box sx={{ flex: isMobile ? 1 : 0 }} />

          {/* Desktop Auth */}
          {!isMobile && (
            <>
              {user ? (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    mr: 1,
                  }}
                >
                  <Chip
                    avatar={
                      <Avatar
                        sx={{
                          bgcolor: "primary.main",
                          width: 28,
                          height: 28,
                          fontSize: 12,
                        }}
                      >
                        {user.username[0].toUpperCase()}
                      </Avatar>
                    }
                    label={user.username}
                    size="small"
                    sx={{ fontWeight: 600 }}
                  />
                  <Tooltip title="Logout">
                    <IconButton
                      size="small"
                      onClick={handleLogout}
                      color="default"
                    >
                      <LogoutIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Box>
              ) : (
                <Button
                  component={Link}
                  href="/login"
                  startIcon={<LoginIcon />}
                  variant="outlined"
                  size="small"
                  sx={{ mr: 1, borderRadius: 2 }}
                >
                  Login
                </Button>
              )}
            </>
          )}

          {/* Cart icon */}
          <Tooltip title="Shopping Cart">
            <IconButton
              onClick={handleCartToggle}
              sx={{
                bgcolor: "primary.main",
                color: "white",
                "&:hover": {
                  bgcolor: "primary.dark",
                },
              }}
            >
              <Badge badgeContent={cartCount} color="secondary" max={99}>
                <ShoppingCartIcon fontSize="small" />
              </Badge>
            </IconButton>
          </Tooltip>

          {/* Mobile menu button */}
          {isMobile && (
            <IconButton onClick={() => setMobileOpen(true)} sx={{ ml: 1 }}>
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{ sx: { width: 280, borderRadius: "16px 0 0 16px" } }}
      >
        <Box
          sx={{
            p: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="h6" fontWeight={700}>
            Menu
          </Typography>
          <IconButton onClick={() => setMobileOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider />
        <List>
          {navLinks.map((link) => (
            <ListItem key={link.href} disablePadding>
              <ListItemButton
                component={Link}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                selected={pathname === link.href}
                sx={{ borderRadius: 2, mx: 1, mb: 0.5 }}
              >
                <ListItemText
                  primary={link.label}
                  primaryTypographyProps={{
                    fontWeight: pathname === link.href ? 700 : 400,
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Divider />
        <Box sx={{ p: 2 }}>
          {user ? (
            <>
              <Chip
                avatar={
                  <Avatar sx={{ bgcolor: "primary.main" }}>
                    {user.username[0].toUpperCase()}
                  </Avatar>
                }
                label={user.username}
                sx={{ mb: 2, width: "100%", justifyContent: "flex-start" }}
              />
              <Button
                fullWidth
                variant="outlined"
                color="error"
                startIcon={<LogoutIcon />}
                onClick={() => {
                  handleLogout();
                  setMobileOpen(false);
                }}
              >
                Logout
              </Button>
            </>
          ) : (
            <Button
              fullWidth
              variant="contained"
              startIcon={<LoginIcon />}
              component={Link}
              href="/login"
              onClick={() => setMobileOpen(false)}
            >
              Login
            </Button>
          )}
        </Box>
      </Drawer>
    </>
  );
}
