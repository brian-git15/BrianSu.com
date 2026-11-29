export type ExperienceItem = {
  title: string;
  description: string;
  logo?: string;
};

export const currentExperience: ExperienceItem[] = [
  {
    title: "DSP Firmware Engineer @ Nokia (prev Infinera)",
    description: "I make class 1M Lasers",
    logo: "/nokia_logo.jpg",
  },
  {
    title: "CS @ UWaterloo",
    description: "Honours Computer Science Specialized in Digital Hardware",
    logo: "/waterloo_logo.jpg",
  },
];

export const previousExperience: ExperienceItem[] = [
  {
    title: "Embedded SWE @ Nokia",
    description: "Building a data analytics tool for the TCAM chip and compiler bitfield testbench",
    logo: "/nokia_logo.jpg",
  },
  {
    title: "SWE @ Airfairness",
    description: "Slaying flight delays with AI, built the backend for +2000 users",
    logo: "/airfairness_logo.jpg",
  },
];
