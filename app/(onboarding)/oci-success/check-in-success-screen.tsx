"use client";

import gsap from "gsap";
import { GlobeIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useCallback, useRef } from "react";

export function CheckInSuccessScreen() {
  const router = useRouter();
  const contentRef = useRef<HTMLDivElement>(null);
  const isTransitioningRef = useRef(false);

  const handleGoClick = useCallback(() => {
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;
    const container = contentRef.current;
    if (!container) {
      isTransitioningRef.current = false;
      router.push("/breakfast");
      return;
    }

    const lines = container.querySelectorAll(".headline-line");
    const button = container.querySelector(".headline-cta");
    const elements = [...lines, button].filter(Boolean);
    if (!elements.length) {
      isTransitioningRef.current = false;
      router.push("/breakfast");
      return;
    }

    gsap.to(elements, {
      filter: "blur(20px)",
      opacity: 0,
      scale: 0.9,
      duration: 0.8,
      stagger: { each: 0.15, from: "end" },
      ease: "power2.in",
      onComplete: () => router.push("/breakfast"),
    });
  }, [router]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        handleGoClick();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleGoClick]);

  useEffect(() => {
    const container = contentRef.current;
    if (!container) return;

    const lines = container.querySelectorAll(".headline-line");
    const button = container.querySelector(".headline-cta");
    const elements = [...lines, button].filter(Boolean);
    if (!elements.length) return;

    gsap.fromTo(
      elements,
      { filter: "blur(20px)", opacity: 0, scale: 0.9 },
      {
        filter: "blur(0px)",
        opacity: 1,
        scale: 1,
        duration: 1.5,
        stagger: { each: 0.3 },
        ease: "power2.out",
      }
    );
  }, []);

  return (
    <div className="min-h-screen">
      {/* Header: same as breakfast */}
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

      {/* Centered content */}
      <main className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center px-4">
        <div ref={contentRef} className="flex max-w-[945px] flex-col items-center gap-6 text-center">
          <h1
            className="text-black text-[40px] md:text-[80px]"
            style={{
              fontFamily: '"TWK Lausanne", system-ui, sans-serif',
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: "-1.5px",
              textAlign: "center",
            }}
          >
            <span className="headline-line block opacity-0">
              Hey Sarah,
            </span>
            <span className="headline-line block opacity-0">
              your check-in is complete.
            </span>
          </h1>
          <Link
            href="/breakfast"
            onClick={(e) => {
              e.preventDefault();
              handleGoClick();
            }}
            className="headline-cta inline-flex items-center gap-2 rounded-[8px] bg-black px-8 py-3.5 text-[15px] font-medium text-white opacity-0 transition hover:bg-black/90"
          >
            Go
            <span aria-hidden>→</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
