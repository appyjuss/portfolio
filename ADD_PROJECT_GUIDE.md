## How to Add a New Project in Under 3 Minutes

### Option 1: Quick Setup (No Custom Layout) ⚡
Uses the default project template with hero + description + tech stack.

**Time: ~2 minutes**

1. Open [src/app/projects.config.js](../projects.config.js)
2. Add a new entry to the `projects` array at the bottom (after the `// ===== FUTURE PROJECTS =====` comment):

```javascript
{
  slug: 'my-project',
  title: 'My Project Title',
  image: '/my-project-image.png',
  techStack: ['React', 'Node.js', 'PostgreSQL'],
  alt: 'My Project',
  description: 'Short description of what your project does...',
  link: '/projects/my-project',
  customComponent: null,
  type: 'future',
}
```

3. Done! Your project is now available at `/projects/my-project` with the default layout.

---

### Option 2: Custom Layout ✨
Create a unique layout for your project while reusing components.

**Time: ~3 minutes**

1. Create a new folder: `src/app/components/projects/MyProject/`
2. Create `page.js` inside it with your custom layout. Use reusable components:

```javascript
'use client';

import ProjectLayout from '@/app/components/ProjectLayout';
import Hero from '@/app/components/Hero';
import SectionWrapper from '@/app/components/SectionWrapper';
import TechStack from '@/app/components/TechStack';

export default function MyProject() {
  return (
    <ProjectLayout title="My Project">
      <Hero 
        title="My Project Title"
        subtitle="A brief description"
        backgroundImage="/my-project-image.png"
      />
      
      <SectionWrapper id="about" title="About">
        <p>Your content here...</p>
      </SectionWrapper>

      <SectionWrapper id="tech" title="Technologies">
        <TechStack technologies={['React', 'Node.js', 'PostgreSQL']} />
      </SectionWrapper>
    </ProjectLayout>
  );
}
```

3. Update [src/app/projects.config.js](../projects.config.js) and set `customComponent: 'MyProject'`:

```javascript
{
  slug: 'my-project',
  title: 'My Project Title',
  image: '/my-project-image.png',
  techStack: ['React', 'Node.js', 'PostgreSQL'],
  alt: 'My Project',
  description: 'Short description...',
  link: '/projects/my-project',
  customComponent: 'MyProject',
  type: 'future',
}
```

---

### Reusable Components Reference

#### `ProjectLayout`
Wrapper that provides back-to-home link and consistent styling.
```javascript
<ProjectLayout title="Page Title" showBackLink={true}>
  {/* Your content */}
</ProjectLayout>
```

#### `Hero`
Full-height hero section with background image.
```javascript
<Hero 
  title="Project Title"
  subtitle="Optional subtitle"
  backgroundImage="/image.png"
  overlay={true}
  overlayOpacity={0.5}
  blur={true}
/>
```

#### `SectionWrapper`
Consistent section styling with optional full-height snap points.
```javascript
<SectionWrapper 
  id="section-id"
  title="Section Title"
  minHeightFull={false}
>
  {/* Your content */}
</SectionWrapper>
```

#### `TechStack`
Display technologies as styled badges.
```javascript
<TechStack technologies={['React', 'Three.js', 'Tailwind']} />
```

---

### Image Handling

All images automatically get the `basePath` prefix for GitHub Pages. Just reference images as:
```javascript
backgroundImage="/my-image.png"  // Will become /portfolio/my-image.png in production
```

If needed, use the utility:
```javascript
import { getImagePath } from '@/app/utils/imageUtils';
const fullPath = getImagePath('/my-image.png');
```

---

### Directory Structure

```
src/app/
├── projects.config.js                 # 👈 Add projects here
├── components/
│   ├── ProjectLayout.js
│   ├── Hero.js
│   ├── TechStack.js
│   ├── SectionWrapper.js
│   └── projects/
│       └── MyProject/
│           └── page.js               # 👈 Optional custom layouts
├── projects/
│   └── [slug]/
│       └── page.js                   # Dynamic route for future projects
└── utils/
    └── imageUtils.js                 # basePath utilities
```

---

### Existing Projects

The following projects remain unchanged and use their original pages:
- `/affordance_perception`
- `/emoki`
- `/firefront`

They're listed in `projects.config.js` with `type: 'existing'` for consistency.
