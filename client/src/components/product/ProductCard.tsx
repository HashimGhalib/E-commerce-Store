import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";

import { Badge } from "@/components/ui/badge";

import type { ICategory, IProduct } from "shared";

interface ProductCardProps {
    product: IProduct;
}

export function ProductCard({ product }: ProductCardProps) {
    const category = product.category as ICategory;
    const firstImage = product.image?.[0];

    const productUrl = `/products/slug/${product.slug}`;

    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg">
            {/* Product image */}
            <Link
                href={productUrl}
                aria-label={`View ${product.name}`}
                className="relative block aspect-square w-full overflow-hidden bg-muted"
            >
                {firstImage ? (
                    <Image
                        src={firstImage}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
                        className="object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-110 sm:p-4"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                        No image available
                    </div>
                )}

                {/* Category badge */}
                {category?.name && (
                    <Badge className="absolute left-3 top-3 z-10 bg-background/90 text-foreground shadow-sm backdrop-blur-md">
                        {category.name}
                    </Badge>
                )}

                {/* Hover overlay */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent p-4 text-center text-xs font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    View product
                </div>
            </Link>

            {/* Product information */}
            <div className="flex flex-1 flex-col p-3 sm:p-4">
                <div className="flex-1 space-y-2">
                    <Link
                        href={productUrl}
                        className="line-clamp-1 text-sm font-semibold transition-colors hover:text-primary sm:text-base"
                    >
                        {product.name}
                    </Link>

                    <p className="line-clamp-2 text-xs leading-5 text-muted-foreground sm:text-sm">
                        {product.description}
                    </p>
                </div>

                {/* Price and action */}
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-3">
                    <span className="text-sm font-bold text-primary sm:text-lg">
                        ${product.price.toFixed(2)}
                    </span>

                    <Link
                        href={productUrl}
                        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-secondary px-3 text-xs font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
                    >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        View
                    </Link>
                </div>
            </div>
        </article>
    );
}