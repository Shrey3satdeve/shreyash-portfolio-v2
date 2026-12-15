import { lazy, Suspense } from "react";
import { useInView } from "../hooks/useInView";

// three.js + textures load only when the visitor gets near this section
const InfiniteGallery = lazy(() => import("@/components/ui/3d-gallery-photography"));

const sampleImages = [
    { src: 'https://images.unsplash.com/photo-1741332966416-414d8a5b8887?w=600&auto=format&fit=crop&q=60', alt: 'Abstract visual 1' },
    { src: 'https://images.unsplash.com/photo-1754769440490-2eb64d715775?w=600&auto=format&fit=crop&q=60', alt: 'Abstract visual 2' },
    { src: 'https://images.unsplash.com/photo-1758640920659-0bb864175983?w=600&auto=format&fit=crop&q=60', alt: 'Abstract visual 3' },
    { src: 'https://plus.unsplash.com/premium_photo-1758367454070-731d3cc11774?w=600&auto=format&fit=crop&q=60', alt: 'Abstract visual 4' },
    { src: 'https://images.unsplash.com/photo-1746023841657-e5cd7cc90d2c?w=600&auto=format&fit=crop&q=60', alt: 'Abstract visual 5' },
    { src: 'https://images.unsplash.com/photo-1741715661559-6149723ea89a?w=600&auto=format&fit=crop&q=60', alt: 'Abstract visual 6' },
    { src: 'https://images.unsplash.com/photo-1725878746053-407492aa4034?w=600&auto=format&fit=crop&q=60', alt: 'Abstract visual 7' },
    { src: 'https://images.unsplash.com/photo-1752588975168-d2d7965a6d64?w=600&auto=format&fit=crop&q=60', alt: 'Abstract visual 8' },
];

export default function DemoOne() {
    const { ref, inView, seen } = useInView<HTMLElement>("400px");

    return (
        <section ref={ref} aria-label="Gallery" className="relative w-full h-screen bg-black z-20 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 z-0">
                {seen && (
                    <Suspense fallback={null}>
                        <InfiniteGallery
                            images={sampleImages}
                            paused={!inView}
                            className="w-full h-full"
                        />
                    </Suspense>
                )}
            </div>

            <p
                aria-hidden="true"
                className="absolute z-10 pointer-events-none mix-blend-difference text-center text-6xl md:text-9xl text-transparent bg-clip-text font-bold m-0 p-0 leading-none px-4"
                style={{
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    fontFamily: "'Great Vibes', cursive",
                    backgroundImage: "linear-gradient(to right, #B0B0B0 0%, #FFFFFF 50%, #B0B0B0 100%)",
                    filter: "drop-shadow(0px 2px 12px rgba(255,255,255,0.28))"
                }}
            >
                My Works
            </p>
        </section>
    );
}
