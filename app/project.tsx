import Image from "next/image";

export type ProjectDetails = {
  id: string;
  title: string;
  year: string;
  location: string;
  client: string;
  disciplines: string[];
  image: string;
  /** Describe the picture once it shows real work; leave empty for stand-ins. */
  imageAlt: string;
};

/**
 * One full-screen project. The content is fixed to the screen and the article
 * clips it, so scrolling uncovers the next project like a curtain.
 */
export function Project({
  id,
  title,
  year,
  location,
  client,
  disciplines,
  image,
  imageAlt,
}: ProjectDetails) {
  return (
    <article id={id} className="relative h-[160svh] [clip-path:inset(0)]">
      <div className="fixed inset-x-0 top-0 h-svh overflow-hidden">
        <Image
          src={image}
          alt=""
          fill
          sizes="50vw"
          className="scale-110 object-cover blur-2xl"
        />
        {/* Keeps the text at 4.5:1 or better over bright pictures. */}
        <div className="absolute inset-0 bg-ground/65" />

        <div className="relative grid h-full grid-cols-3 grid-rows-[auto_auto_minmax(0,1fr)_auto] gap-x-gutter gap-y-4 px-edge pt-6 pb-22 text-small lg:grid-cols-12 lg:grid-rows-[auto_minmax(0,1fr)_auto] lg:py-26">
          <p className="lg:col-span-4">{year}</p>
          <p className="lg:col-span-2 lg:col-start-9 lg:row-start-1">
            {location}
          </p>
          <p className="text-right lg:col-span-2 lg:col-start-11 lg:row-start-1">
            {client}
          </p>
          <h2 className="col-span-full text-lead lg:col-span-4 lg:row-start-2">
            {title}
          </h2>
          <div className="relative col-span-full lg:col-span-4 lg:col-start-5 lg:row-span-3 lg:row-start-1">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(min-width: 64rem) 120vh, 100vh"
              className="object-cover"
            />
          </div>
          <ul className="col-span-full flex gap-4 lg:col-span-4 lg:row-start-3 lg:block">
            {disciplines.map((discipline) => (
              <li key={discipline}>
                <span aria-hidden="true" className="mr-2">
                  +
                </span>
                {discipline}
              </li>
            ))}
          </ul>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 inset-x-edge hidden grid-cols-4 border-r border-ink/10 lg:grid"
        >
          <span className="border-l border-ink/10" />
          <span className="border-l border-ink/10" />
          <span className="border-l border-ink/10" />
          <span className="border-l border-ink/10" />
        </div>
      </div>
    </article>
  );
}
