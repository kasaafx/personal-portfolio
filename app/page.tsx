import Image from "next/image";
import { Footer } from "./footer";
import { Name } from "./name";
import { Nav } from "./nav";
import { Project, type ProjectDetails } from "./project";

const GRID = "grid grid-cols-4 gap-x-gutter md:grid-cols-6 lg:grid-cols-12";

const LINK =
  "underline decoration-1 underline-offset-4 decoration-quiet transition-colors duration-(--duration-feedback) hover:decoration-ink";

const LEAD_LINK =
  "underline decoration-[0.05em] underline-offset-[0.14em] decoration-line transition-colors duration-(--duration-feedback) hover:decoration-ink";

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

/** Stand-in text and pictures, to be replaced with real projects. */
const PROJECTS: ProjectDetails[] = [
  {
    id: "ux-ui",
    title: "Project one: a short line about the work",
    year: "Year",
    location: "Location",
    client: "Client",
    disciplines: ["UX/UI"],
    image: "/temp/phone.jpg",
    imageAlt: "",
  },
  {
    id: "branding",
    title: "Project two: a short line about the work",
    year: "Year",
    location: "Location",
    client: "Client",
    disciplines: ["Branding"],
    image: "/temp/desk.jpg",
    imageAlt: "",
  },
  {
    id: "graphic",
    title: "Project three: a short line about the work",
    year: "Year",
    location: "Location",
    client: "Client",
    disciplines: ["Graphic design"],
    image: "/temp/graphic.jpg",
    imageAlt: "",
  },
];

export default function Home() {
  return (
    <>
      <Nav />

      <main>
        <div
          id="home"
          className="relative flex min-h-svh flex-col overflow-clip px-edge pb-26"
        >
          <header className="relative z-10 flex justify-between gap-6 py-6 text-small">
            <span>Kasa</span>
            <p className="text-right">UX/UI, branding and graphic designer</p>
          </header>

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
          {PROJECTS.map((project) => (
            <Project key={project.id} {...project} />
          ))}
        </section>

        <section
          id="about"
          aria-labelledby="about-title"
          className="section-light px-edge pt-10 pb-26 lg:pb-42"
        >
          <div className={GRID}>
            <h2
              id="about-title"
              className="col-span-full mb-6 text-small lg:col-span-3"
            >
              About
            </h2>
            <p className="col-span-full text-lead lg:col-span-9 lg:indent-[3.4em]">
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

          <div className={`${GRID} mt-16 gap-y-10 lg:mt-26`}>
            <h3 className="col-span-full text-small text-quiet lg:col-span-3 lg:col-start-4">
              Education
            </h3>
            <dl className="col-span-full lg:col-span-6">
              {EDUCATION.map((entry) => (
                <div
                  key={entry.school}
                  className="grid grid-cols-[7rem_1fr] border-t border-line py-4"
                >
                  <dt className="text-small leading-6 text-quiet">
                    {entry.years}
                  </dt>
                  <dd>
                    <p>{entry.school}</p>
                    <p className="text-small text-quiet">{entry.detail}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          id="sound"
          aria-labelledby="sound-title"
          className="px-edge pt-10 pb-26 lg:pb-42"
        >
          <div className={`${GRID} gap-y-10`}>
            <h2 id="sound-title" className="col-span-full text-small lg:col-span-3">
              Sound
            </h2>
            <ul className="col-span-full text-title lg:col-span-9">
              <li>Ambient</li>
              <li>Hypnotic</li>
              <li>Raw techno</li>
            </ul>
            <dl className="col-span-full grid gap-6 md:grid-cols-2 lg:col-span-9 lg:col-start-4 lg:gap-x-gutter">
              <div>
                <dt className="text-small text-quiet">Label</dt>
                <dd className="mt-2">
                  Member of TEPPAKT, a Mongolian underground techno label
                </dd>
              </div>
              <div>
                <dt className="text-small text-quiet">Live set</dt>
                <dd className="mt-2">
                  <a
                    href="https://youtu.be/lfrRTg9UhBc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK}
                  >
                    Loone LIVE x Room 11, Ulaanbaatar
                  </a>
                  <span className="block">
                    One of 12 artists chosen to play for Loone Berlin in Mongolia
                  </span>
                </dd>
              </div>
            </dl>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
