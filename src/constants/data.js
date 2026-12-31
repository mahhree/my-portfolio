import coffeeMug from '../assets/img/header-img.gif';
import cafeLogo from '../assets/img/cafeLogo.png';
import cake from '../assets/img/cake.png';
import coffeeBean from '../assets/img/coffeeBean.png';
import muffin from '../assets/img/muffin.png';
import tea from '../assets/img/tea.png';
import utensils from '../assets/img/utensils.png';
import whippedCream from '../assets/img/whippedCream.png';
import frap from '../assets/img/frap.png';
import hot from '../assets/img/hot.png';
import iced from '../assets/img/iced.png';
import toGo from '../assets/img/toGo.png';


export const IMAGES = {
  coffeeMug,
  cafeLogo,
  cake,
  coffeeBean,
  muffin,
  tea,
  utensils,
  whippedCream,
  frap,
  hot,
  iced,
  toGo,
};

export const PRICES = {
  linkedin: 2.50,
  github: 2.00,
  connect: 3.75,
  email: 3.75,
  project: 4.50,
  skill: 0.75,
  resume: 1.25,
};

export const SKILL_COLORS = [
  '#edd1a1',
  '#d7fbb8',
  '#d2c0f0',
  '#8dcce1',
  '#edbbce',
  '#ededed',
];

export const skillGroups = [
  {
    title: 'Languages',
    skills: [
      { img: cake, name: 'TypeScript' },
      { img: coffeeBean, name: 'JavaScript' },
      { img: muffin, name: 'Python' },
      { img: tea, name: 'Java' },
      { img: utensils, name: 'SQL' },
      { img: whippedCream, name: 'HTML' },
      { img: hot, name: 'CSS' },
    ],
  },
  {
    title: 'Frameworks and APIs',
    skills: [
      { img: iced, name: 'Node.js' },
      { img: frap, name: 'React' },
      { img: toGo, name: 'Next.js' },
      { img: cake, name: 'Angular' },
      { img: coffeeBean, name: 'FastAPI' },
      { img: muffin, name: 'Tailwind CSS' },
      { img: tea, name: 'RESTful APIs' },
    ],
  },
  {
    title: 'Tools and practices',
    skills: [
      { img: utensils, name: 'Git' },
      { img: whippedCream, name: 'Bitbucket' },
      { img: hot, name: 'GitHub Actions' },
      { img: iced, name: 'Vercel' },
      { img: frap, name: 'Docker' },
      { img: toGo, name: 'Kubernetes' },
      { img: cake, name: 'Grafana' },
      { img: coffeeBean, name: 'Jira' },
      { img: muffin, name: 'Confluence' },
      { img: tea, name: 'Agile / Scrum' },
      { img: utensils, name: 'Claude' },
    ],
  },
];

export const experience = [
  {
    company: 'Premier America Credit Union',
    role: 'Software Engineer',
    dates: 'May 2024 - October 2026',
    items: [
      {
        img: hot,
        bg: '#B79FDB',
        title: 'Check Hold System',
        subtitle: 'Angular · TypeScript · Node.js',
        desc: 'Developed an automated check deposit hold system integrated directly with the core banking system, reducing fraud by ~70% and eliminating the manual internal work.',
      },
      {
        img: iced,
        bg: '#A9C97C',
        title: 'Digital Banking Platform',
        subtitle: 'Angular · TypeScript · Node.js',
        desc: 'Rebuilt and launched a full digital account opening and online banking experience, reducing manual internal workflows by ~50%.',
      },
      {
        img: frap,
        bg: '#D9BC98',
        title: 'ACH & Remote Deposit',
        subtitle: 'React · Python · RESTful APIs',
        desc: 'Built ACH enrollment and remote deposit capture for business members from the ground up, designing secure RESTful APIs and integrating third-party platforms.',
      },
    ],
  },
  {
    company: 'Santa Barbara Public Defenders',
    role: 'Software Engineer Intern',
    dates: 'August 2022 - May 2023',
    items: [
      {
        img: tea,
        bg: '#8dcce1',
        title: 'IT Ticketing System',
        subtitle: 'Microsoft PowerApps',
        desc: 'Built an internal ticketing system the IT department used to track and resolve issues, and set up version control practices so a large team could work on the same code.',
      },
    ],
  },
];

// The carousel opens on the second project.
export const projects = [
  {
    img: muffin,
    bg: '#D98C9A',
    title: 'Cardberry',
    subtitle: 'Python · FastAPI · SQLite · HTMX',
    desc: 'Built a live web platform that tracks trading card inventory, sales, trades, and profit with current market prices. Phone scanning pages turn card photos into sales and trades to review.',
  },
  {
    img: cake,
    bg: '#8FC7B5',
    title: 'Client Website & Admin Dashboard',
    subtitle: 'Next.js · React · TypeScript · Tailwind CSS',
    desc: 'Built a searchable inventory site for a trading card business, so the owner can send customers one link instead of screenshots, and an admin dashboard for updating it without a developer.',
  },
  {
    img: coffeeBean,
    bg: '#E0B45C',
    title: 'Stray Cafe',
    subtitle: 'Godot · GDScript · Blender · Python',
    desc: 'A 3D cafe game in progress. Building a playable prototype with an autonomous cat character and a coffee-making mechanic.',
  },
  {
    img: toGo,
    bg: '#5A9DB5',
    title: 'React Portfolio',
    subtitle: 'React · GitHub Pages',
    desc: 'Personal portfolio project showcasing professional accomplishments, built and maintained on GitHub as a living record of growth as a full-stack engineer.',
  },
];

export function fmt(n) {
  return '$' + n.toFixed(2);
}
