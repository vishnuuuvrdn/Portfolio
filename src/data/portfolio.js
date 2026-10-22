export const EMAIL = "vishnuvardhan9376@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/vishnuuuvrdn/";
export const GITHUB = "https://github.com/vishnuuuvrdn";

export const NAV = [
  ["work", "Work"],
  ["about", "About"],
  ["contact", "Contact"],
];

// Add a new project by adding one object here (and a tone in styles/Work.css).
// `link` and `github` are optional.
export const projects = [
  {
    name: "CodeSync",
    tone: "charcoal",
    tags: ["React", "WebRTC", "AWS"],
    summary: "Write and run code together in real time, with a shared terminal.",
    tech: "React, NodeJS, ExpressJS, MongoDB, WebRTC, Docker, Tailwind",
    description:
      "Developed a MERN-based collaborative coding platform with real-time workspace management and multi-user code synchronization. Implemented Docker-based code execution and a real-time terminal for multiple programming languages. Deployed the backend on AWS EC2 (Ubuntu + Docker) and the frontend on Cloudflare Workers. Integrated Monaco Editor, live code synchronization, file management.",
    link: "https://codesync.vishnuuuvrdn.me",
    github: "https://github.com/vishnuuuvrdn/codesync",
  },
  {
    name: "Cineboxd",
    tone: "green",
    tags: ["MERN", "JWT", "TMDB API"],
    summary: "Discover films and track your watchlist, favorites and history.",
    tech: "ExpressJS, NodeJS, React, Tailwind, JWT, bcrypt, MongoDB, TMDB API",
    description:
      "Developed a full-stack movie tracking platform that integrates the TMDB API to help users discover films and manage their watchlists, favorites, and viewing history. The backend relies on Node.js, Express, and MongoDB to drive REST APIs that handle persistent user activity, alongside a secure authentication system using JWT, bcrypt password hashing, and role-based admin access. On the frontend, the React application ensures a smooth and highly responsive experience by leveraging React Query caching and Axios interceptors for efficient data fetching, with the entire Single Page Application (SPA) deployed globally via Cloudflare Workers.",
    link: "https://cineboxd.vishnuuuvrdn.me",
    github: "https://github.com/vishnuuuvrdn/cineboxd",
  },
  {
    name: "LinkHub",
    tone: "olive",
    tags: ["Express", "JWT", "React"],
    summary: "Bring your content, socials, and favorite links together.",
    tech: "ExpressJS, NodeJS, JWT, React, MongoDB",
    description:
      "Developed a URL-shortening backend using Node.js, Express.js, and MongoDB, supporting custom short slugs, unique short-link generation, and HTTP 302 redirects. Implemented JWT using access and refresh tokens stored in HTTP-only cookies, with password hashing and email verification. Built authenticated REST APIs for creating, retrieving, and deleting user-specific links, with URL validation, slug collision checks, and email-based password recovery.",
    github: "https://github.com/vishnuuuvrdn/Linkhub",
  },
];