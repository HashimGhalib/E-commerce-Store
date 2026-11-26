import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductFilters } from "@/components/product/ProductFilters";
import { PaginationControls } from "@/components/PaginationControls";

import { getProducts, getCategories } from "@/lib/api";

interface SearchParamsProps {
    searchParams: Promise<{
        category?: string;
        sort?: string;
        search?: string;
        page?: string;
    }>;
}

export default async function ProductsPage({
    searchParams,
}: SearchParamsProps) {
    // Resolve URL search parameters.
    const resolvedParams = await searchParams;

    const currentPage = Math.max(
        1,
        Number(resolvedParams.page) || 1
    );

    // Fetch products and categories concurrently.
    const [products, categories] = await Promise.all([
        getProducts(resolvedParams),
        getCategories(),
    ]);

    return (
        <main className="container mx-auto space-y-8 px-4 py-10 sm:px-6 lg:px-8">
            {/* Page header */}
            <header className="space-y-2 border-b border-border pb-6">
                <h1 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
                    All Products
                </h1>

                <p className="text-sm text-muted-foreground">
                    Browse our entire catalog with instant filtering and search.
                </p>
            </header>

            {/* Filters and product listing */}
            <div className="flex flex-col gap-8 md:flex-row md:items-start">
                {/* Product filters */}
                <ProductFilters categories={categories.data} />

                {/* Product listing */}
                <section className="min-w-0 flex-1 space-y-5">
                    {/* Results information */}
                    <div className="flex items-center justify-between border-b border-border pb-3">
                        <p className="text-xs font-semibold text-muted-foreground sm:text-sm">
                            Showing {products.data.length}{" "}
                            {products.data.length === 1 ? "Product" : "Products"}
                        </p>
                    </div>

                    {/* Product grid */}
                    <ProductGrid products={products.data} />

                    {/* Pagination */}
                    {products.totalPages > 1 && (
                        <div className="pt-6">
                            <PaginationControls
                                currentPage={currentPage}
                                totalPages={products.totalPages}
                            />
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}