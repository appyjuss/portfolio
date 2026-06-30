import { projects } from "./projectsData";
import { experience } from "./experienceData";

// Categories shown in the home "ls" explorer. Add more here (e.g. writing,
// talks) and they appear as filter tabs automatically.
//
// Book shape: { title, author, note? }
export const collections = [
  {
    key: "projects",
    label: "projects",
    type: "projects",
    items: projects,
  },
  {
    key: "experience",
    label: "experience",
    type: "experience",
    items: experience,
  },
  {
    key: "books",
    label: "books",
    type: "books",
    items: [
      // Add books here, e.g.:
      // { title: "The Pragmatic Programmer", author: "Hunt & Thomas", note: "re-reading" },
    ],
  },
];
