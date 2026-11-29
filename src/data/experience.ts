export type ExperienceItem = {
  title: string;
  role: string;
  place: string;
  description: string;
  logo?: string;
};

export const currentExperience: ExperienceItem[] = [
  {
    title: "DSP Firmware Engineer @ Nokia (prev Infinera)",
    role: "DSP Firmware Engineer",
    place: "Nokia · prev Infinera",
    description: "I make class 1M lasers.",
    logo: "/nokia_logo.jpg",
  },
  {
    title: "CS @ UWaterloo",
    role: "Honours Computer Science",
    place: "UWaterloo · Digital Hardware",
    description: "Specialized in digital hardware.",
    logo: "/waterloo_logo.jpg",
  },
];

export const previousExperience: ExperienceItem[] = [
  {
    title: "Embedded SWE @ Nokia",
    role: "Embedded SWE",
    place: "Nokia",
    description: "Data analytics for the TCAM chip and a compiler bitfield testbench.",
    logo: "/nokia_logo.jpg",
  },
  {
    title: "SWE @ Airfairness",
    role: "Software Engineer",
    place: "Airfairness",
    description: "Backend for flight-delay AI serving 2000+ users.",
    logo: "/airfairness_logo.jpg",
  },
];
