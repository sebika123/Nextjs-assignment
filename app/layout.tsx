import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { CartDrawer } from "@/components/cart/CartDrawer";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: {
    default: "EcommerceSite — Modern Commerce",
    template: "%s | EcommerceSite",
  },
  description: "A modern e-commerce dashboard",
  keywords: ["ecommerce", "shopping", "fashion", "electronics", "MUI"],
  openGraph: {
    title: "EcommerceSite — Modern Commerce",
    description: "A modern e-commerce dashboard.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <meta name="emotion-insertion-point" content="" />
      </head>
      <body style={{ margin: 0, backgroundColor: "#f5f5f5" }}>
        <Providers>
          <Navbar />
          <CartDrawer />
          <main style={{ minHeight: "100vh", paddingTop: "64px" }}>
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
