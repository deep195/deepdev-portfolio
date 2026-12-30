import { acts, approach, awards, projects, courseDecks, sideProjects, teardowns } from "@/data/portfolio";
import { FEATURED } from "./Work";
import { RESULTS } from "./Results";

const moreCount =
  projects.length - FEATURED.length + sideProjects.length + teardowns.length + courseDecks.length;

/** The page's sections in order. The header, menu and contents list all read from here. */
export const SECTIONS = [
  { id: "approach", label: "Approach", count: `${approach.steps.length} steps` },
  { id: "work", label: "Work", count: `${FEATURED.length} projects` },
  { id: "results", label: "Results", count: `${RESULTS.length} results` },
  { id: "awards", label: "Awards", count: `${awards.length} awards` },
  { id: "more", label: "More work", count: `${moreCount} more pieces` },
  { id: "career", label: "Career", count: `${acts.length} steps` },
  { id: "contact", label: "Contact", count: "Email or résumé" },
];
