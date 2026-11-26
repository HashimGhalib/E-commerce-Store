"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import {
    ChevronLeft,
    ChevronRight,
    Maximize2,
    X,
} from "lucide-react";

interface ProductGalleryProps {
    images: string[];
    productName: string;
}

export function ProductGallery({
    images,
    productName,
}: ProductGalleryProps) {
    const validImages = images?.filter(Boolean) ?? [];

    const [activeIndex, setActiveIndex] = useState(0);
    const [isFullscreen, setIsFullscreen] = useState(false);

    const totalImages = validImages.length;
    const activeImage = validImages[activeIndex];

    const showPrevious = useCallback(() => {
        setActiveIndex((current) =>
            current <= 0 ? totalImages - 1 : current - 1
        );
    }, [totalImages]);

    const showNext = useCallback(() => {
        setActiveIndex((current) =>
            current >= totalImages - 1 ? 0 : current + 1
        );
    }, [totalImages]);

    // Keyboard navigation and scroll locking for fullscreen mode.
    useEffect(() => {
        if (!isFullscreen) return;

        const previousOverflow = document.body.style.overflow;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setIsFullscreen(false);
            }

            if (event.key === "ArrowLeft" && totalImages > 1) {
                showPrevious();
            }

            if (event.key === "ArrowRight" && totalImages > 1) {
                showNext();
            }
        };

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isFullscreen, showNext, showPrevious, totalImages]);

    if (!activeImage) {
        return (
            <div className="flex aspect-square w-full items-center justify-center rounded-2xl border border-border bg-muted text-sm text-muted-foreground">
                No product image available
            </div>
        );
    }

    return (
        <>
            <div className="w-full space-y-3">
                <div className="grid min-w-0 gap-3 md:grid-cols-[76px_minmax(0,1fr)]">
                    {/* Product thumbnails */}
                    {totalImages > 1 && (
                        <div className="order-2 flex gap-2 overflow-x-auto pb-1 md:order-1 md:max-h-[600px] md:flex-col md:overflow-x-hidden md:overflow-y-auto md:pb-0">
                            {validImages.map((image, index) => {
                                const isActive = activeIndex === index;

                                return (
                                    <button
                                        key={`${image}-${index}`}
                                        type="button"
                                        onClick={() => setActiveIndex(index)}
                                        aria-label={`View image ${index + 1}`}
                                        aria-pressed={isActive}
                                        className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 bg-muted transition-all duration-200 md:h-[76px] md:w-[76px] ${isActive
                                                ? "border-primary ring-2 ring-primary/20"
                                                : "border-transparent opacity-70 hover:border-border hover:opacity-100"
                                            }`}
                                    >
                                        <Image
                                            src={image}
                                            alt={`${productName} thumbnail ${index + 1}`}
                                            fill
                                            sizes="76px"
                                            className="object-contain p-1"
                                        />
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    {/* Main product image */}
                    <div className="group relative order-1 aspect-square min-w-0 overflow-hidden rounded-2xl border border-border bg-muted md:order-2">
                        <button
                            type="button"
                            onClick={() => setIsFullscreen(true)}
                            aria-label="Open product image in fullscreen"
                            className="absolute inset-0 z-10 cursor-zoom-in"
                        >
                            <Image
                                key={activeImage}
                                src={activeImage}
                                alt={productName}
                                fill
                                priority
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 50vw"
                                className="object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-110 md:p-8"
                            />
                        </button>

                        {/* Image counter */}
                        <div className="pointer-events-none absolute right-3 top-3 z-20 rounded-full bg-background/80 px-3 py-1.5 text-xs font-medium text-foreground shadow-sm backdrop-blur-md">
                            {activeIndex + 1} / {totalImages}
                        </div>

                        {/* Fullscreen indicator */}
                        <div className="pointer-events-none absolute bottom-3 right-3 z-20 rounded-full bg-background/80 p-2 text-foreground shadow-sm backdrop-blur-md">
                            <Maximize2 className="h-4 w-4" />
                        </div>

                        {/* Previous and next controls */}
                        {totalImages > 1 && (
                            <>
                                <button
                                    type="button"
                                    onClick={showPrevious}
                                    aria-label="Previous product image"
                                    className="absolute left-3 top-1/2 z-30 -translate-y-1/2 rounded-full border border-border bg-background/90 p-2 text-foreground shadow-md transition hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                >
                                    <ChevronLeft className="h-5 w-5" />
                                </button>

                                <button
                                    type="button"
                                    onClick={showNext}
                                    aria-label="Next product image"
                                    className="absolute right-3 top-1/2 z-30 -translate-y-1/2 rounded-full border border-border bg-background/90 p-2 text-foreground shadow-md transition hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                >
                                    <ChevronRight className="h-5 w-5" />
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Fullscreen image viewer */}
            {isFullscreen && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={`${productName} image viewer`}
                    onClick={() => setIsFullscreen(false)}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
                >
                    {/* Close button */}
                    <button
                        type="button"
                        onClick={() => setIsFullscreen(false)}
                        aria-label="Close fullscreen image"
                        className="absolute right-4 top-4 z-50 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
                    >
                        <X className="h-6 w-6" />
                    </button>

                    {/* Fullscreen image counter */}
                    <div className="absolute left-1/2 top-6 z-50 -translate-x-1/2 rounded-full bg-white/10 px-4 py-2 text-sm text-white">
                        {activeIndex + 1} / {totalImages}
                    </div>

                    {/* Enlarged image */}
                    <div
                        className="relative h-[75vh] w-full max-w-6xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <Image
                            key={`fullscreen-${activeImage}`}
                            src={activeImage}
                            alt={`${productName} - enlarged view`}
                            fill
                            priority
                            sizes="100vw"
                            className="object-contain"
                        />
                    </div>

                    {/* Fullscreen navigation */}
                    {totalImages > 1 && (
                        <>
                            <button
                                type="button"
                                onClick={(event) => {
                                    event.stopPropagation();
                                    showPrevious();
                                }}
                                aria-label="Previous image"
                                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 md:left-8"
                            >
                                <ChevronLeft className="h-7 w-7" />
                            </button>

                            <button
                                type="button"
                                onClick={(event) => {
                                    event.stopPropagation();
                                    showNext();
                                }}
                                aria-label="Next image"
                                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 md:right-8"
                            >
                                <ChevronRight className="h-7 w-7" />
                            </button>
                        </>
                    )}
                </div>
            )}
        </>
    );
}