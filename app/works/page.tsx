import type { Metadata } from "next";
import { Header } from "@/components/header";
import { PageTransition } from "@/components/page-transition";
import { Canvas } from "./canvas";
import { WorksGrid } from "./works-grid";

export const metadata: Metadata = {
  title: "Works, everythinisentropy (Kasa)",
  description:
    "Selected UX/UI, branding and graphic design work, posters and artworks by Kasa.",
};

/** Keeps the pictures close to their size on a laptop on wide screens. */
const COLUMN = "mx-auto max-w-400";

export default function Works() {
  return (
    <PageTransition>
      <main>
        <div className="px-edge">
          <Header />
          <div className={COLUMN}>
            <h1 className="mt-16 overflow-hidden pb-[0.15em] text-title">
              <span className="block animate-rise">Selected Works</span>
            </h1>
            <WorksGrid />
          </div>
        </div>

        <section
          id="artworks"
          aria-labelledby="artworks-title"
          className="overflow-clip"
        >
          <div className="px-edge">
            <div className={`${COLUMN} border-t border-line pt-16 pb-10`}>
              <h2 id="artworks-title" className="reveal text-title">
                Artworks
              </h2>
            </div>
          </div>
          <Canvas />
        </section>
      </main>
    </PageTransition>
  );
}
