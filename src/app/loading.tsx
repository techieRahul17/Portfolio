"use client";

import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";

/**
 * Shown while a route's server components stream in.
 *
 * The game at "/" gets a plain screen in the loader's own colour, so the
 * hand-off to the game is seamless — a skeleton of grey blocks there would
 * flash before the black loader and read as flicker.
 */
export default function Loading() {
  const pathname = usePathname();

  if (pathname === "/") {
    // Exactly the game loader's background, nothing on it: when the game's
    // own loader mounts, nothing moves, nothing flashes.
    return <div className="bg-bg fixed inset-0 z-[60]" aria-busy="true" aria-label="Loading the game" />;
  }

  return (
    <Container size="wide" className="pt-[calc(var(--nav-h)+4rem)] pb-24">
      <div className="animate-pulse">
        <div className="bg-bg-3 h-3 w-32 rounded-full" />
        <div className="bg-bg-3 mt-8 h-[clamp(2.75rem,9vw,7.5rem)] w-full max-w-3xl rounded-2xl" />
        <div className="bg-bg-3 mt-4 h-[clamp(2.75rem,9vw,7.5rem)] w-full max-w-xl rounded-2xl" />
        <div className="mt-12 space-y-3">
          <div className="bg-bg-3 h-4 w-full max-w-lg rounded-full" />
          <div className="bg-bg-3 h-4 w-full max-w-md rounded-full" />
        </div>
        <div className="mt-16 grid gap-4 sm:grid-cols-2">
          <div className="bg-bg-3 h-56 rounded-2xl" />
          <div className="bg-bg-3 h-56 rounded-2xl" />
        </div>
      </div>
    </Container>
  );
}
