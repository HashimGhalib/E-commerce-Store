import type { IProduct } from "shared";

import { ProductCard } from "./ProductCard";

interface ProductGridProps {
    products: IProduct[];
}

export function ProductGrid({ products }: ProductGridProps) {
    if (!products || products.length === 0) {
        return (
            <div className="flex min-h-[250px] flex-col items-center justify-center rounded-xl border border-dashed border-border px-4 text-center">
                <h3 className="text-lg font-semibold">No products found</h3>

                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                    Try changing your search or adjusting your filters.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {products.map((product) => (
                <ProductCard
                    key={String(product._id)}
                    product={product}
                />
            ))}
        </div>
    );
}