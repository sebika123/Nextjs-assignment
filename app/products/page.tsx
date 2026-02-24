import type { Metadata } from "next";
import { getAllProducts, getAllCategories } from "@/lib/api";
import { ProductsPageSearchParams } from "@/lib/types";
import { ProductsClient } from "@/components/products/ProductsClient";
import { ErrorDisplay } from "@/components/ui/ErrorDisplay";
import { Box } from "@mui/material";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse our full catalog of products across all categories.",
};

interface ProductsPageProps {
  searchParams: ProductsPageSearchParams;
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const sort = searchParams.sort ?? "asc";

  // Serverside fetching
  const [productsResult, categoriesResult] = await Promise.all([
    getAllProducts(sort),
    getAllCategories(),
  ]);

  if (productsResult.error) {
    return (
      <Box sx={{ maxWidth: 1280, mx: "auto", px: 3 }}>
        <ErrorDisplay
          title="Failed to load products"
          message={productsResult.error.message}
        />
      </Box>
    );
  }

  const products = productsResult.data ?? [];
  const categories = categoriesResult.data ?? [];

  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Product Catalog",
            description: "Browse our full catalog of products.",
            numberOfItems: products.length,
          }),
        }}
      />
      <ProductsClient
        products={products}
        categories={categories}
        initialSearchParams={searchParams}
      />
    </>
  );
}
