import { Button } from "@/components/ui/button";
import ReviewSection from "@/components/reviews/ReviewSection";
import { ProductGallery } from "@/components/product/ProductGallery";

import { getProductBySlug } from "@/lib/api";

interface ProductPageProps {
    params: Promise<{ slug: string }>;
}

export default async function ProductDetailPage({
    params,
}: ProductPageProps) {
    const { slug } = await params;

    const product = await getProductBySlug(slug);

    // Product not found.
    if (!product) {
        return (
            <main className="container mx-auto px-4 py-16 text-center">
                <h1 className="text-2xl font-bold">
                    Product not found
                </h1>

                <p className="mt-2 text-muted-foreground">
                    The product you are looking for does not exist.
                </p>
            </main>
        );
    }

    return (
        <main className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            {/* Product details */}
            <section className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">

                {/* Product gallery */}
                <div className="min-w-0">
                    <ProductGallery
                        key={String(product._id)}
                        images={product.image ?? []}
                        productName={product.name}
                    />
                </div>

                {/* Product information */}
                <div className="flex min-w-0 flex-col gap-8 py-2 lg:py-6">
                    <div className="space-y-5">
                        {/* Product name */}
                        <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                            {product.name}
                        </h1>

                        {/* Product description */}
                        <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                            {product.description}
                        </p>

                        {/* Product price */}
                        <p className="text-2xl font-bold text-primary sm:text-3xl">
                            ${product.price.toFixed(2)}
                        </p>
                    </div>

                    {/* Add to cart */}
                    <div className="flex flex-col gap-4 border-t border-border pt-6">
                        <Button
                            size="lg"
                            className="w-full rounded-full px-6 text-base sm:w-fit"
                        >
                            Add to Cart
                        </Button>
                    </div>
                </div>
            </section>

            {/* Product reviews */}
            <section className="mt-16 border-t border-border pt-10 sm:mt-20">
                <ReviewSection
                    productId={product._id.toString()}
                    averageRating={product.ratingsAverage ?? 0}
                    totalReviews={product.ratingsCount ?? 0}
                />
            </section>
        </main>
    );
}