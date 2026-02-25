"use client";

import gsap from "gsap";
import { ArrowLeftIcon, GlobeIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Carousel_002 } from "@/components/ui/skiper-ui/skiper48";

const breakfastImages = [
  { src: "/breakfast/vegan-breakfast-box.png", alt: "Vegan breakfast box" },
  { src: "/breakfast/vegetarian-breakfast-box.png", alt: "Vegetarian breakfast box" },
  { src: "/breakfast/breakfast-box-herzhaft.png", alt: "Breakfast box Herzhaft" },
  { src: "/breakfast/breakfast-box-glutenfrei.png", alt: "Gluten-free breakfast box" },
  { src: "/breakfast/breakfast-box-classic.png", alt: "Classic breakfast box" },
];

export function BreakfastScreen() {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    gsap.fromTo(
      card,
      { filter: "blur(20px)", opacity: 0, scale: 0.98 },
      {
        filter: "blur(0px)",
        opacity: 1,
        scale: 1,
        duration: 0.2,
        ease: "power2.out",
      }
    );
  }, []);

  return (
    <div className="min-h-screen">
      {/* Header: logo bold black, nav black sans-serif with ample spacing */}
      <header className="flex items-center justify-between px-6 py-5 md:px-10 lg:px-12">
        <Link href="/oci-complete" className="text-xl font-bold tracking-tight text-black">
          Numa
        </Link>
        <nav className="flex items-center gap-8 text-[15px] font-medium text-black">
          <Link href="#" className="hover:opacity-70">
            Locations
          </Link>
          <Link href="#" className="hover:opacity-70">
            Offers & Benefits
          </Link>
          <Link href="#" className="hover:opacity-70">
            Business Travel
          </Link>
          <Link href="#" className="hover:opacity-70">
            My Trips
          </Link>
          <button type="button" className="text-black hover:opacity-70" aria-label="Language">
            <GlobeIcon className="h-5 w-5" />
          </button>
          <Link href="#" className="hover:opacity-70">
            Sign up
          </Link>
        </nav>
      </header>

      {/* Main content card: 70% viewport width, max 1250px, centered */}
      <main className="mx-auto w-[70vw] max-w-[1250px] px-4 pb-20 pt-2 md:px-8">
        <div
          ref={cardRef}
          className="overflow-hidden rounded-[24px] bg-white opacity-0 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.08)]"
        >
          <div className="grid h-[700px] grid-cols-1 lg:grid-cols-2">
            {/* Left column (~60%): Back, title, body, primary CTA, secondary link */}
            <div className="flex flex-col justify-between p-8 md:p-10 lg:p-12">
              <div>
                <Link
                  href="/oci-success"
                  className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-black hover:opacity-70"
                >
                  <ArrowLeftIcon className="h-4 w-4" />
                  Back
                </Link>
                <h1 className="mb-6 text-[28px] font-bold leading-tight tracking-tight text-black md:text-[32px]">
                  Breakfast box delivery
                </h1>
                <div className="space-y-4 text-[15px] leading-relaxed text-black/85">
                  <p>
                    Your breakfast box will be delivered outside your room between 7:00 and 8:00 AM. We leave it quietly
                    outside your door, and you don&apos;t need to be there when we arrive.
                  </p>
                  <p>
                    Choose your options by 12:00 PM Berlin time, the day of arrival; we&apos;ll pick our Bircher Muesli for
                    you if you&apos;d rather not. Either way, you&apos;re set for the morning. ✨
                  </p>
                </div>
              </div>
              <div className="mt-10 space-y-4">
                <Link
                  href="#"
                  className="flex w-full items-center justify-center rounded-[8px] bg-black px-8 py-3.5 text-[15px] font-medium text-white transition hover:bg-black/90"
                >
                  Choose your breakfast
                </Link>
                <Link href="#" className="block w-full text-center text-sm font-medium text-black hover:opacity-70">
                  Skip for now
                </Link>
              </div>
            </div>

            {/* Right column (~40%): card carousel – keep as is */}
            <div className="flex items-center justify-center bg-[#faf9f8] p-6 md:p-8 lg:p-10">
              <div className="flex h-full min-h-[340px] w-full items-center justify-center">
                <Carousel_002
                  images={breakfastImages}
                  loop
                  className="!max-w-[260px] Carousel_002--compact"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
