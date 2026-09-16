import { projects } from "./projectsData";
import { experience } from "./experienceData";
import { certs } from "./certsData";

// Categories shown in the home "ls" explorer. Add more here (e.g. writing,
// talks) and they appear as filter tabs automatically.
//
// Book shape: { title, author, note? }
// Cert shape: see certsData.js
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
    key: "certs",
    label: "certs",
    type: "certs",
    items: certs,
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
