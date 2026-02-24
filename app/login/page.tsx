"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Container,
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
  InputAdornment,
  IconButton,
  Chip,
  Divider,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import LoginIcon from "@mui/icons-material/Login";
import StorefrontIcon from "@mui/icons-material/Storefront";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { useAppDispatch, useAuth } from "@/lib/hooks";
import { loginAsync, clearError } from "@/lib/store/authSlice";

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const { token, isLoading, error } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") ?? "/";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (token) router.push(redirect);
  }, [token, router, redirect]);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!username.trim() || !password.trim()) return;
    dispatch(loginAsync({ username: username.trim(), password }));
  }

  function fillDemo() {
    setUsername("mor_2314");
    setPassword("83r5^_");
  }

  return (
    <Box
      sx={{
        minHeight: "calc(100vh - 64px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "grey.50",
        py: 6,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 5 },
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 4,
          }}
        >
          {/* Logo */}
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 64,
                height: 64,
                borderRadius: 3,
                bgcolor: "primary.main",
                color: "white",
                mb: 2,
              }}
            >
              <StorefrontIcon fontSize="large" />
            </Box>
            <Typography variant="h4" fontWeight={800} gutterBottom>
              Welcome back
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Sign in to access your cart and orders
            </Typography>
          </Box>

          {/* Static credentials */}
          <Alert
            severity="info"
            icon={<InfoOutlinedIcon fontSize="small" />}
            sx={{ mb: 3, borderRadius: 3 }}
            action={
              <Button
                size="small"
                color="info"
                onClick={fillDemo}
                sx={{ fontWeight: 700 }}
              >
                Use
              </Button>
            }
          >
            <Typography variant="body2" fontWeight={600} gutterBottom>
              Demo Credentials
            </Typography>
            <Typography variant="caption" display="block">
              Username: mor_2314
            </Typography>
            <Typography variant="caption">Password: 83r5^_</Typography>
          </Alert>

          {/* Error */}
          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>
              {error}
            </Alert>
          )}

          {/* Form */}
          <Box component="form" onSubmit={handleSubmit} noValidate>
            <TextField
              label="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              fullWidth
              autoComplete="username"
              autoFocus
              sx={{ mb: 2.5 }}
            />

            <TextField
              label="Password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              fullWidth
              autoComplete="current-password"
              sx={{ mb: 3 }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      size="small"
                    >
                      {showPassword ? (
                        <VisibilityOffIcon />
                      ) : (
                        <VisibilityIcon />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              disabled={isLoading || !username || !password}
              startIcon={
                isLoading ? (
                  <Box
                    component="span"
                    sx={{
                      width: 18,
                      height: 18,
                      border: "2px solid",
                      borderColor: "rgba(255,255,255,0.3)",
                      borderTopColor: "white",
                      borderRadius: "50%",
                      animation: "spin 0.8s linear infinite",
                      "@keyframes spin": {
                        to: { transform: "rotate(360deg)" },
                      },
                    }}
                  />
                ) : (
                  <LoginIcon />
                )
              }
              sx={{ py: 1.75, borderRadius: 3, fontSize: "1rem" }}
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </Box>
        </Paper>

        <Typography
          variant="caption"
          color="text.disabled"
          sx={{ display: "block", textAlign: "center", mt: 3 }}
        >
          By signing in, you agree to our Terms of Service
        </Typography>
      </Container>
    </Box>
  );
}
