"use client";

import gsap from "gsap";
import { ArrowLeftIcon, GlobeIcon, MenuIcon, XIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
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
  const [menuOpen, setMenuOpen] = useState(false);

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
      <header className="flex items-center justify-between px-5 py-4 lg:px-6 lg:py-5 xl:px-12">
        <Link href="/oci-complete" className="text-xl font-bold tracking-tight text-black">
          Numa
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 text-[15px] font-medium text-black lg:flex">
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

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="text-black lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </header>

      {/* Mobile nav drawer */}
      {menuOpen && (
        <nav className="flex flex-col gap-4 border-b border-black/10 px-5 pb-5 text-[15px] font-medium text-black lg:hidden">
          <Link href="#" className="hover:opacity-70" onClick={() => setMenuOpen(false)}>
            Locations
          </Link>
          <Link href="#" className="hover:opacity-70" onClick={() => setMenuOpen(false)}>
            Offers & Benefits
          </Link>
          <Link href="#" className="hover:opacity-70" onClick={() => setMenuOpen(false)}>
            Business Travel
          </Link>
          <Link href="#" className="hover:opacity-70" onClick={() => setMenuOpen(false)}>
            My Trips
          </Link>
          <Link href="#" className="hover:opacity-70" onClick={() => setMenuOpen(false)}>
            Sign up
          </Link>
        </nav>
      )}

      <main className="mx-auto w-full max-w-[1250px] px-4 pb-20 pt-2 md:w-[70vw] md:px-8">
        <div
          ref={cardRef}
          className="overflow-hidden rounded-[20px] bg-white opacity-0 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.08)] lg:rounded-[24px]"
        >
          <div className="grid grid-cols-1 lg:h-[700px] lg:grid-cols-2">
            {/* Carousel — shown first on mobile (visual hook), right column on desktop */}
            <div className="order-1 flex items-center justify-center bg-[#faf9f8] px-6 py-8 lg:order-2 lg:p-10">
              <div className="flex w-full items-center justify-center lg:h-full lg:min-h-[340px]">
                <Carousel_002
                  images={breakfastImages}
                  loop
                  className="!max-w-[240px] lg:!max-w-[260px] Carousel_002--compact"
                />
              </div>
            </div>

            {/* Content column — below carousel on mobile, left column on desktop */}
            <div className="order-2 flex flex-col justify-between p-6 pb-8 lg:order-1 lg:p-12">
              <div>
                <Link
                  href="/oci-success"
                  className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-black hover:opacity-70 lg:mb-6"
                >
                  <ArrowLeftIcon className="h-4 w-4" />
                  Back
                </Link>
                <h1 className="mb-4 text-[24px] font-bold leading-tight tracking-tight text-black lg:mb-6 lg:text-[32px]">
                  Breakfast box delivery
                </h1>
                <div className="space-y-3 text-[14px] leading-relaxed text-black/85 lg:space-y-4 lg:text-[15px]">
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
              <div className="mt-8 space-y-3 lg:mt-10 lg:space-y-4">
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
          </div>
        </div>
      </main>
    </div>
  );
}
