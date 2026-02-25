import { Carousel_002 } from "@/components/ui/skiper-ui/skiper48";

// Placeholder images so the carousel works out of the box.
// Replace with your own paths (e.g. /images/x.com/13.jpeg) when you have the assets.
const placeholderImages = [
  { src: "https://picsum.photos/260/380?random=1", alt: "Illustrations by my fav AarzooAly" },
  { src: "https://picsum.photos/260/380?random=2", alt: "Illustrations by my fav AarzooAly" },
  { src: "https://picsum.photos/260/380?random=3", alt: "Illustrations by my fav AarzooAly" },
  { src: "https://picsum.photos/260/380?random=4", alt: "Illustrations by my fav AarzooAly" },
  { src: "https://picsum.photos/260/380?random=5", alt: "Illustrations by my fav AarzooAly" },
  { src: "https://picsum.photos/260/380?random=6", alt: "Illustrations by my fav AarzooAly" },
  { src: "https://picsum.photos/260/380?random=7", alt: "Illustrations by my fav AarzooAly" },
  { src: "https://picsum.photos/260/380?random=8", alt: "Illustrations by my fav AarzooAly" },
  { src: "https://picsum.photos/260/380?random=9", alt: "Illustrations by my fav AarzooAly" },
  { src: "https://picsum.photos/260/380?random=10", alt: "Illustrations by my fav AarzooAly" },
  { src: "https://picsum.photos/260/380?random=11", alt: "Illustrations by my fav AarzooAly" },
];

export default function CarouselPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#f5f4f3]">
      <Carousel_002 images={placeholderImages} loop />
    </div>
  );
}
