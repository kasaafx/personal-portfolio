import type { ReactNode } from "react";
import Image from "next/image";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MoreWorks } from "@/components/more-works";
import { Name } from "@/components/name";
import { PageTransition } from "@/components/page-transition";
import { Project } from "@/components/project";
import { FEATURED } from "@/lib/projects";

const GRID = "grid grid-cols-4 gap-x-gutter md:grid-cols-6 lg:grid-cols-12";

const LINK =
  "underline decoration-1 underline-offset-4 decoration-quiet transition-colors duration-(--duration-feedback) hover:decoration-ink";

const LEAD_LINK =
  "underline decoration-[0.05em] underline-offset-[0.14em] decoration-line transition-colors duration-(--duration-feedback) hover:decoration-ink";

const SERVICES = ["UX/UI", "Branding", "Graphic design"];

const EDUCATION = [
  {
    years: "2021–2025",
    school: "University of Finance and Economics",
    detail: "Finance and risk management",
  },
  {
    years: "2019–2020",
    school: "Khangai Institute (MCYT)",
    detail: "Print graphic design, vocational level 3",
  },
  {
    years: "2009–2021",
    school: "School No. 75",
    detail: "Complete secondary education",
  },
];

function AboutList({
  title,
  className,
  children,
}: {
  title: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <div className={`${GRID} gap-y-6 ${className}`}>
      <h3 className="col-span-full text-small text-quiet lg:col-span-3 lg:col-start-4">
        {title}
      </h3>
      <dl className="col-span-full lg:col-span-6">{children}</dl>
    </div>
  );
}

function AboutRow({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="reveal grid grid-cols-[7rem_1fr] border-t border-line py-4">
      <dt className="text-small leading-6 text-quiet">{term}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export default function Home() {
  return (
    <PageTransition>
      <main>
        <div
          id="home"
          className="relative flex min-h-svh flex-col overflow-clip px-edge pb-26"
        >
          <Header />

          <div className="absolute top-18 right-edge bottom-[24%] left-[28%] lg:bottom-[30%] lg:left-[42%]">
            <Image
              src="/temp/opening.jpg"
              alt=""
              fill
              preload
              sizes="(min-width: 64rem) 58vw, 72vw"
              className="object-cover object-[38%_50%] lg:object-center"
            />
          </div>

          <div className="relative mt-auto">
            <Name />
          </div>
        </div>

        <section id="work" aria-label="Work">
          {FEATURED.map((project) => (
            <Project key={project.id} {...project} />
          ))}
        </section>

        <section
          id="about"
          aria-labelledby="about-title"
          className="section-light px-edge pt-26 pb-26 lg:py-42"
        >
          <div className={GRID}>
            <h2
              id="about-title"
              className="col-span-full mb-6 text-small lg:col-span-3"
            >
              About
            </h2>
            <p className="reveal col-span-full text-lead text-pretty lg:col-span-9 lg:indent-[calc((100%+var(--gutter))*2/9)]">
              I’m Kasa, a{" "}
              <a href="#ux-ui" className={LEAD_LINK}>
                UX/UI
              </a>{" "}
              designer in Ulaanbaatar. I also work in{" "}
              <a href="#branding" className={LEAD_LINK}>
                branding
              </a>{" "}
              and{" "}
              <a href="#graphic" className={LEAD_LINK}>
                graphic design
              </a>
              , and play as a DJ.
            </p>
          </div>

          {/* The picture lines up with the first words of the text above. */}
          <div className={`${GRID} mt-16 gap-y-4 text-small lg:mt-26`}>
            <div className="reveal col-span-full flex items-end justify-between md:col-span-2 md:block md:text-right lg:col-start-4">
              <h3>Services</h3>
              <ul className="text-right text-quiet md:mt-4">
                {SERVICES.map((service) => (
                  <li key={service}>{service}</li>
                ))}
              </ul>
            </div>
            <div className="reveal relative col-span-full aspect-4/5 md:col-span-4">
              <Image
                src="/kasa.webp"
                alt="Kasa standing in front of a wall in low light, in black and white"
                fill
                // Shown exactly as supplied: compressing again would band the dark gradient.
                unoptimized
                className="object-cover"
              />
            </div>
          </div>

          <AboutList title="Education" className="mt-16 lg:mt-26">
            {EDUCATION.map((entry) => (
              <AboutRow key={entry.school} term={entry.years}>
                <p>{entry.school}</p>
                <p className="text-small text-quiet">{entry.detail}</p>
              </AboutRow>
            ))}
          </AboutList>

          <AboutList title="Sound" className="mt-16">
            <AboutRow term="Style">Ambient, hypnotic, raw techno</AboutRow>
            <AboutRow term="Label">
              <p>TEPPAKT</p>
              <p className="text-small text-quiet">
                Member of the Mongolian underground techno label
              </p>
            </AboutRow>
            <AboutRow term="Live set">
              <p>
                <a
                  href="https://youtu.be/lfrRTg9UhBc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK}
                >
                  Loone LIVE x Room 11, Ulaanbaatar
                </a>
              </p>
              <p className="text-small text-quiet">
                One of 12 artists chosen to play for Loone Berlin in Mongolia
              </p>
            </AboutRow>
          </AboutList>
        </section>

        <MoreWorks />
      </main>

      <Footer />
    </PageTransition>
  );
}
