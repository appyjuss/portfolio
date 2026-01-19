/**
 * projects.config.js
 * Centralized metadata for all portfolio projects.
 * 
 * For new projects, simply add an entry to the `projects` array.
 * If a project needs a custom layout, create a component at:
 * src/app/components/projects/ProjectName/page.js
 * and reference it in the `customComponent` field.
 * 
 * Otherwise, new projects will automatically use the default layout
 * from the dynamic route at src/app/projects/[slug]/page.js
 */

const projects = [
  {
    slug: 'affordance_perception',
    title: 'Effects of Postural Sway and Illumination on Affordance Perception',
    image: '/Ramp_Project.png',
    techStack: ['Unity', 'C#', 'VR Development'],
    alt: 'Effects of Postural Sway and Illumination on Affordance Perception',
    description:
      'This project explores how postural sway and different illumination conditions affect affordance perception in a VR environment.',
    link: '/affordance_perception',
    customComponent: null, // Uses existing page, not dynamic route
    type: 'existing', // existing | future
  },
  {
    slug: 'emoki',
    title: 'Emoki',
    image: '/emoki.png',
    techStack: ['React', 'Node.js', 'Sentiment Analysis API'],
    alt: 'Emoki',
    description:
      'A platform that uses sentiment analysis to provide real-time emotional insights based on user inputs, helping users track and manage their emotions.',
    link: '/emoki',
    customComponent: null,
    type: 'existing',
  },
  {
    slug: 'firefront',
    title: 'Firefront',
    image: '/firefront.png',
    alt: 'Firefront',
    techStack: ['Figma', 'UX Research', 'Prototyping'],
    link: '/firefront',
    customComponent: null,
    description:
      'A UI/UX project focused on designing an emergency evacuation coordination system, optimizing user experience for crisis management.',
    type: 'existing',
  },
  {
    slug: 'designers_touch',
    title: 'The Designers Touch',
    image: '/destouch.png',
    techStack: ['React', 'Three.js', 'Firebase'],
    alt: 'The Designers Touch',
    description:
      'A web-based tool allowing users to design and visualize their creations on 3D models, integrating real-time rendering and Firebase for data management.',
    link: '/designers_touch',
    customComponent: null,
    type: 'existing',
  },
  // ===== FUTURE PROJECTS =====
  // Template for new projects:
  // {
  //   slug: 'my-new-project',
  //   title: 'My New Project Title',
  //   image: '/my-project-image.png',
  //   techStack: ['Tech1', 'Tech2', 'Tech3'],
  //   alt: 'My New Project',
  //   description: 'Short description of the project...',
  //   link: '/projects/my-new-project',
  //   customComponent: null, // Set to 'MyNewProject' if using a custom layout component
  //   type: 'future',
  // },
];

module.exports = { projects };
