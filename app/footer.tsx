import Image from "next/image";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#sound", label: "Sound" },
  { href: "#contact", label: "Contact" },
];

/** The last picture is always visible; the others light up under the pointer. */
const PICTURES = [
  "/temp/opening.jpg",
  "/temp/phone.jpg",
  "/temp/desk.jpg",
  "/temp/graphic.jpg",
];

const LINK = "underline-offset-4 hover:underline";

export function Footer() {
  return (
    <footer
      id="contact"
      className="flex min-h-svh flex-col border-t border-line px-edge pt-10 pb-26 text-small lg:pb-6"
    >
      <p className="text-title">
        everythin
        <br />
        is
        <br />
        entropy
      </p>

      <div className="mt-16 grid grid-cols-2 gap-x-gutter gap-y-10 lg:grid-cols-12">
        <nav aria-labelledby="footer-navigation" className="col-span-2 lg:col-span-6">
          <h2 id="footer-navigation" className="text-quiet">
            Navigation
          </h2>
          <ul className="mt-4 grid grid-flow-col grid-cols-2 grid-rows-3 gap-x-gutter gap-y-1 lg:w-2/3">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={LINK}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 lg:col-span-4">
          <h2 className="text-quiet">Contact</h2>
          <a
            href="mailto:kasaafx@gmail.com"
            className={`mt-4 block w-fit text-[1.625rem] leading-[1.1] tracking-[-0.035em] ${LINK}`}
          >
            kasaafx@gmail.com
          </a>
          <a href="tel:+97686656108" className={`mt-2 block w-fit ${LINK}`}>
            +976 8665 6108
          </a>
        </div>

        <div className="col-span-2">
          <h2 className="text-quiet">Location</h2>
          <p className="mt-4">Ulaanbaatar, Mongolia</p>
        </div>
      </div>

      <div className="mt-auto grid grid-cols-2 pt-16 lg:grid-cols-5">
        {PICTURES.map((picture) => (
          <div
            key={picture}
            className="relative hidden aspect-square opacity-0 transition-opacity duration-1500 ease-settle first:col-start-2 last:col-start-2 last:block last:opacity-100 hover:opacity-100 hover:duration-(--duration-feedback) lg:block lg:last:col-start-auto"
          >
            <Image
              src={picture}
              alt=""
              fill
              sizes="(min-width: 64rem) 20vw, 50vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-between gap-6 lg:mt-16">
        <p className="text-quiet">© 2026 everythinisentropy</p>
        <a
          href="https://youtu.be/lfrRTg9UhBc"
          target="_blank"
          rel="noopener noreferrer"
          className={LINK}
        >
          YouTube
        </a>
      </div>
    </footer>
  );
}
