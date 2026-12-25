export type Discipline = "UX/UI" | "Branding" | "Graphic design";

export type ProjectDetails = {
  id: string;
  name: string;
  /** One line about the work, shown on the full-screen projects. */
  title: string;
  year: string;
  location: string;
  client: string;
  disciplines: Discipline[];
  image: string;
  /** Describe the picture once it shows real work; leave empty for stand-ins. */
  imageAlt: string;
};

/** Stand-in text, to be replaced with real projects. */
const STAND_IN = {
  title: "A short line about the work",
  year: "Year",
  location: "Location",
  client: "Client",
  imageAlt: "",
};

export const PROJECTS: ProjectDetails[] = [
  {
    ...STAND_IN,
    id: "ux-ui",
    name: "Project one",
    title: "Project one: a short line about the work",
    disciplines: ["UX/UI"],
    image: "/temp/phone.jpg",
  },
  {
    ...STAND_IN,
    id: "branding",
    name: "Project two",
    title: "Project two: a short line about the work",
    disciplines: ["Branding"],
    image: "/temp/desk.jpg",
  },
  {
    ...STAND_IN,
    id: "graphic",
    name: "Project three",
    title: "Project three: a short line about the work",
    disciplines: ["Graphic design"],
    image: "/temp/graphic.jpg",
  },
  {
    ...STAND_IN,
    id: "project-four",
    name: "Project four",
    disciplines: ["Branding"],
    image: "/temp/opening.jpg",
  },
  {
    ...STAND_IN,
    id: "project-five",
    name: "Project five",
    disciplines: ["UX/UI"],
    image: "/temp/phone.jpg",
  },
  {
    ...STAND_IN,
    id: "project-six",
    name: "Project six",
    disciplines: ["Branding"],
    image: "/temp/desk.jpg",
  },
  {
    ...STAND_IN,
    id: "project-seven",
    name: "Project seven",
    disciplines: ["Graphic design"],
    image: "/temp/graphic.jpg",
  },
  {
    ...STAND_IN,
    id: "project-eight",
    name: "Project eight",
    disciplines: ["Graphic design"],
    image: "/temp/opening.jpg",
  },
  {
    ...STAND_IN,
    id: "project-nine",
    name: "Project nine",
    disciplines: ["UX/UI"],
    image: "/temp/phone.jpg",
  },
];

/** The first projects fill the screen on the home page; the rest are "more works". */
export const FEATURED = PROJECTS.slice(0, 3);
export const MORE = PROJECTS.slice(3);
