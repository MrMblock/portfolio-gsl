export const navLinks = [
  {
    id: 1,
    name: 'Accueil',
    href: '#home',
  },
  {
    id: 2,
    name: 'A propos',
    href: '#about',
  },
  {
    id: 3,
    name: 'Experience',
    href: '#work',
  },

];

export const myProjects = [
   {
    title: 'Les Pages Afrocarib',
    desc: "Pilotage du développement d’une plateforme dédiée à l’entrepreneuriat et à la culture afro‑caribéenne : création de profils, gestion de contenu et intégration de paiements/analytics. Encadrement technique des juniors pour assurer une diffusion portée et durable.",
    subdesc:
      'Plateforme complète avec Django et Bootstrap.',
    href: 'https://lespagesafrocarib.com',
    texture: '/textures/project/project6.mp4',
    logo: '/assets/pagesafro.png',
    logoStyle: {
      backgroundColor: 'black',
      border: '0.2px solid black',
      boxShadow: '0px 0px 60px 0px black',
    },
    spotlight: '/assets/spotlight5.png',
    tags: [
      {
        id: 1,
        name: 'Django',
        path: '/assets/django.svg',
      },
      {
        id: 2,
        name: 'Bootstrap',
        path: '/assets/bootstrap.png',
      },
      {
        id: 3,
        name: 'Google Analytics',
        path: '/assets/google analytics.svg',
      },
    ],
  },
  {
    title: 'Projet Citoyen - IPSSI',
    desc: "Un projet qui synthétise notre étude sur la place des femmes dans la prise de désicion financière au sein du couple. Au sein d'un couple, l'accès aux ressources et la prise de décision restent des marqueurs forts des rapports de genre. Cette étude met en lumière les progrès, mais aussi les resistances qui freinent encore une véritable égalité.",
    subdesc:
      'Plateforme complète avec Vite.js + React, Tailwind CSS et GSAP.',
    href: 'https://projet-ipssi.vercel.app',
    texture: '/textures/project/project1.mp4',
    logo: '/assets/citoyen.png',
    logoStyle: {
      backgroundColor: 'black',
      border: '0.2px solid black',
      boxShadow: '0px 0px 60px 0px black',
    },
    spotlight: '/assets/spotlight1.png',
    tags: [
      {
        id: 1,
        name: 'React.js',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'TailwindCSS',
        path: 'assets/tailwindcss.png',
      },
      {
        id: 3,
        name: 'Vite.js',
        path: '/assets/vitejs.png',
      },
      {
        id: 4,
        name: 'GSAP',
        path: '/assets/gsap.svg',
      },
    ],
  },
  {
    title: 'Chatou Futsal',
    desc: "Le site de Chatou Futsal est une plateforme conviviale, offrant des informations sur les horaires d’entraînement, les événements, et les résultats des compétitions. Il permet aux utilisateurs  de suivre les actualités, et de s'inscrire à des séances d'essai via une interface responsive, adaptée à tous les appareils.",
    subdesc:
      'Elementor, avec des plugins PHP et ScoreNCo',
    href: 'https://chatoufutsal.fr',
    texture: '/textures/project/project2.mp4',
    logo: '/assets/chatou.png',
    logoStyle: {
      backgroundColor: '#13202F',
      border: '0.2px solid #17293E',
      boxShadow: '0px 0px 60px 0px #2F6DB54D',
    },
    spotlight: '/assets/spotlight2.png',
    tags: [
      {
        id: 1,
        name: 'Elemenor',
        path: '/assets/elementor.png',
      },
      {
        id: 2,
        name: 'PHP',
        path: 'assets/php.svg',
      },
      {
        id: 3,
        name: 'ScoreNCo',
        path: '/assets/scorenco.png',
      },
    ],
  },
  {
    title: 'Mon Portfolio',
    desc: "J'ai développé un projet interactif avec Three.js, React et Tailwind CSS pour afficher des modèles 3D animés. L'interface permet une exploration fluide des objets 3D et des animations, avec une gestion réactive des composants et un design moderne et responsive. Ce projet met en valeur mes compétences en développement frontend et en 3D web.",
    subdesc:
      'ThreeJS (react-three), Vite.js (React) et TailwindCSS',
    href: 'https://gabriel-saintlouis.com',
    texture: '/textures/project/project3.mp4',
    logo: '/assets/gojo.png',
    logoStyle: {
      backgroundColor: '#60f5a1',
      background:
        'linear-gradient(0deg, #60F5A150, #60F5A150), linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(208, 213, 221, 0.8) 100%)',
      border: '0.2px solid rgba(208, 213, 221, 1)',
      boxShadow: '0px 0px 60px 0px rgba(35, 131, 96, 0.3)',
    },
    spotlight: '/assets/spotlight3.png',
    tags: [
      {
        id: 1,
        name: 'React.js',
        path: '/assets/react.svg',
      },
      {
        id: 2,
        name: 'TailwindCSS',
        path: 'assets/tailwindcss.png',
      },
      {
        id: 3,
        name: 'ThreeJS',
        path: '/assets/threejs.png',
      },
      {
        id: 4,
        name: 'Vite.js',
        path: '/assets/vitejs.png',
      },
    ],
  },
];

export const calculateSizes = (isSmall, isMobile, isTablet) => {
  return {
    deskScale: isSmall ? 0.05 : isMobile ? 0.06 : 0.065,
    deskPosition: isMobile ? [0.5, -4.5, 0] : [0.25, -5.5, 0],
    cubePosition: isSmall ? [4, -5, 0] : isMobile ? [5, -5, 0] : isTablet ? [5, -5, 0] : [9, -5.5, 0],
    reactLogoPosition: isSmall ? [3, 4, 0] : isMobile ? [5, 4, 0] : isTablet ? [5, 4, 0] : [12, 3, 0],
    ringPosition: isSmall ? [-5, 7, 0] : isMobile ? [-10, 10, 0] : isTablet ? [-12, 10, 0] : [-24, 10, 0],
    targetPosition: isSmall ? [-5, -10, -10] : isMobile ? [-9, -10, -10] : isTablet ? [-11, -7, -10] : [-13, -13, -10],
  };
};

export const workExperiences = [
  {
    id: 1,
    name: 'Axone Conseils',
    pos: 'Tech Lead',
    duration: "1er Octobre 2025 - Aujourd'hui",
    title: "Tech lead sur le développement d’un logiciel de gestion de paie et comptabilité, j’assure la conception et la mise en œuvre de l’architecture web et mobile avec React.js, Django et PostgreSQL.",
    icon: '/assets/axone conseils.png',
    animation: 'flip',
  },
  {
    id: 2,
    name: 'Les Pages Afrocarib',
    pos: 'Lead Developer',
    duration: "Mai 2025 - Aujourd'hui",
    title: "Pilotage du développement d’une plateforme dédiée à l’entrepreneuriat et à la culture afro‑caribéenne : architecture full‑stack (React, Django), création de profils, gestion de contenu et intégration de paiements/analytics. Encadrement technique des juniors pour assurer une diffusion portée et durable.",
    icon: '/assets/pagesafro.png',
    animation: 'dance',
  },
  {
    id: 3,
    name: 'Akerva',
    pos: 'Stagiaire Cybersécurité',
    duration: 'Mai 2024 - Octobre 2024',
    title: "Participation à des pentests web, contre-audits, élaboration de matrices de sécurité. Ce stage m'a permis d'acquérir des compétences clés réutilisables dans ma carrière de développeur.",
    icon: '/assets/akerva.png',
    animation: 'taunt'
  },
];

export const Songs = [
  {
    id: 1,
    name: 'Nujabes - Luv(sic) feat.Shing02',
    song: '/assets/songs/pt1.mp3',
  },
  {
    id: 2,
    name: 'Nujabes - Luv(sic) Part 2 feat.Shing02',
    song: '/assets/songs/pt2.mp3',
  },
  {
    id: 3,
    name: 'Nujabes - Luv(sic) Part 3 feat.Shing02',
    song: '/assets/songs/pt3.mp3',
  },
  {
    id: 4,
    name: 'Nujabes - Luv(sic) Part 4 feat.Shing02',
    song: '/assets/songs/pt4.mp3',
  },
  {
    id: 5,
    name: 'Nujabes - Luv(sic) Part 5 feat.Shing02',
    song: '/assets/songs/pt5.mp3',
  },
  {
    id: 6,
    name: 'Nujabes - Luv(sic) Grande Finale feat.Shing02',
    song: '/assets/songs/pt6.mp3',
  },
];