"use client";

import gsap from "gsap";
import { CheckIcon, PencilLineIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useRef } from "react";

const CHECKLIST_ITEMS = [
  { label: "Guest info", subtitle: "Verify phone and contact details" },
  { label: "ID Verification", subtitle: "Upload your ID" },
  { label: "Billing Address", subtitle: "Confirm your address" },
  { label: "Signature", subtitle: "Enter your signature" },
];

export function HomeScreen() {
  const router = useRouter();
  const pageRef = useRef<HTMLDivElement>(null);
  const isTransitioningRef = useRef(false);

  const handleGoToNextGuest = useCallback(() => {
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;

    const page = pageRef.current;
    if (!page) {
      router.push("/oci-success");
      return;
    }

    gsap.to(page, {
      filter: "blur(20px)",
      opacity: 0,
      scale: 0.98,
      duration: 0.8,
      ease: "power2.in",
      onComplete: () => router.push("/oci-success"),
    });
  }, [router]);

  return (
    <div ref={pageRef} className="min-h-screen flex flex-col">
      <div className="flex flex-col lg:flex-row flex-1 min-h-screen">
        {/* Left column: hotel room image with booking details */}
        <div className="relative w-full lg:w-1/2 min-h-[50vh] lg:min-h-screen">
          <Image
            src="/hotel-room.png"
            alt="Hotel room"
            fill
            className="object-cover"
            priority
            sizes="50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10 lg:p-12">
            <p className="text-white/90 text-sm mb-2 flex items-center gap-2">
              Tue, Dec 10 <span className="inline-block">→</span> Wed, Dec 11
            </p>
            <h1
              className="text-[32px] md:text-[48px] font-bold tracking-tight mb-4"
              style={{ color: "#F08C9D" }}
            >
              Sketch
            </h1>
            <p className="text-white/90 text-[15px] font-medium mb-0.5">
              Grunberger Str. 54, Berlin
            </p>
            <p className="text-white/90 text-[15px] mb-3">
              Room Type: Intimate Studio
            </p>
            <p className="text-white/90 text-[15px] mb-0.5">
              Main Guest: Hello Hyona
            </p>
            <p className="text-white/90 text-[15px]">
              Reservation ID: BLOMLGEJ-1
            </p>
          </div>
        </div>

        {/* Right column: self check-in panel */}
        <div
          className="w-full lg:w-1/2 flex flex-col items-center justify-center p-8 md:p-12"
          style={{ backgroundColor: "#F9D1D8" }}
        >
          <div className="flex flex-col items-center w-full max-w-md">
            <h2 className="text-[24px] md:text-[28px] font-bold text-black mb-1">
              Self Check-in (EN)
            </h2>
            <p className="text-[14px] text-black/70 mb-6">
              before arrival at Sketch
            </p>

            {/* Checklist */}
            <div className="flex flex-col gap-3 w-full mb-8">
              {CHECKLIST_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-xl bg-white px-5 py-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-green-500">
                      <CheckIcon className="h-4 w-4 text-white" strokeWidth={3} />
                    </div>
                    <div>
                      <p className="text-[12px] text-black/60 leading-tight">
                        {item.subtitle}
                      </p>
                      <p className="text-[16px] font-semibold text-black leading-tight">
                        {item.label}
                      </p>
                    </div>
                  </div>
                  <PencilLineIcon className="h-5 w-5 text-black/40" />
                </div>
              ))}
            </div>

            {/* Go to Next Guest button */}
            <button
              type="button"
              onClick={handleGoToNextGuest}
              className="w-full rounded-xl bg-black py-4 text-[16px] font-semibold text-white transition hover:bg-black/90 active:scale-[0.98]"
            >
              Complete check-in
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
