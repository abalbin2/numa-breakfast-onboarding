"use client";

import gsap from "gsap";
import { CheckIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

const DISPLAY_DURATION = 4;
const EXIT_DURATION = 0.8;

export function HomeScreen() {
  const router = useRouter();
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const timer = setTimeout(() => {
      gsap.to(page, {
        filter: "blur(20px)",
        opacity: 0,
        scale: 0.98,
        duration: EXIT_DURATION,
        ease: "power2.in",
        onComplete: () => router.push("/oci-success"),
      });
    }, DISPLAY_DURATION * 1000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div ref={pageRef} className="min-h-screen flex flex-col">
      {/* Two-column layout */}
      <div className="flex flex-col lg:flex-row flex-1 min-h-screen">
        {/* Left column: hotel room image with overlay and booking details */}
        <div className="relative w-full lg:w-1/2 min-h-[50vh] lg:min-h-screen">
          <Image
            src="https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80"
            alt="Hotel room"
            fill
            className="object-cover"
            priority
            sizes="50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10 lg:p-12">
            <p className="text-white/90 text-sm mb-2">Tue, Dec 10 → Wed, Dec 11</p>
            <h1 className="text-white text-[32px] md:text-[48px] font-bold tracking-tight mb-4" style={{ color: "#F08C9D" }}>
              Sketch
            </h1>
            <p className="text-white/90 text-[15px] mb-1">Grünberger Str. 54, Berlin</p>
            <p className="text-white/90 text-[15px] mb-1">Room Type: Family Suite</p>
            <p className="text-white/90 text-[15px] mb-1">Main Guest: Logan Sargent</p>
            <p className="text-white/90 text-[15px]">Reservation ID: DUTCQOVZ-1</p>
          </div>
        </div>

        {/* Right column: success message */}
        <div className="w-full lg:w-1/2 flex flex-col items-center justify-center bg-white p-8 md:p-12">
          <div className="flex flex-col items-center gap-6 text-center max-w-md">
            <div
              className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-black"
              style={{ backgroundColor: "#F08C9D" }}
            >
              <CheckIcon className="h-10 w-10 text-black" strokeWidth={3} />
              <span className="absolute -top-1 -right-1 text-black text-lg">*</span>
            </div>
            <h2 className="text-[24px] md:text-[28px] font-bold text-black leading-tight">
              Your check-in was successful!
            </h2>
            <p className="text-[15px] text-black/85 leading-relaxed">
              Remember: Your access key will be available on the day of arrival.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
