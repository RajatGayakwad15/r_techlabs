import {
    benefitIcon1,
    benefitIcon2,
    benefitIcon3,
    benefitIcon4,
    benefitImage2,
    benefitImage3,
    chromecast,
    disc02,
    discord,
    discordBlack,
    facebook,
    figma,
    file02,
    framer,
    homeSmile,
    instagram,
    notification2,
    notification3,
    notification4,
    notion,
    photoshop,
    plusSquare,
    protopie,
    raindrop,
    recording01,
    recording03,
    roadmap1,
    roadmap2,
    roadmap3,
    roadmap4,
    searchMd,
    slack,
    sliders04,
    telegram,
    twitter,
    yourlogo,
  } from "../assets";
  
  export const navigation = [
    {
      id: "0",
      title: "Services",
      url: "#features",
    },
    {
      id: "1",
      title: "Pricing",
      url: "#pricing",
    },
    {
      id: "2",
      title: "Solutions",
      url: "#how-to-use",
    },
    {
      id: "3",
      title: "Roadmap",
      url: "#roadmap",
    },
    {
      id: "4",
      title: "New account",
      url: "#signup",
      onlyMobile: true,
    },
    {
      id: "5",
      title: "Sign in",
      url: "#login",
      onlyMobile: true,
    },
  ];
  
  export const heroIcons = [homeSmile, file02, searchMd, plusSquare];
  
  export const notificationImages = [notification4, notification3, notification2];
  
  export const companyLogos = [yourlogo, yourlogo, yourlogo, yourlogo, yourlogo];
  
  export const rTechlabsServices = [
    "Custom Software Development",
    "Cloud Solutions & DevOps",
    "Enterprise Applications",
  ];
  
  export const rTechlabsServicesIcons = [
    recording03,
    recording01,
    disc02,
    chromecast,
    sliders04,
  ];
  
  export const roadmap = [
    {
      id: "0",
      title: "Web Application Development",
      text: "Build scalable web applications with modern frameworks. From frontend to backend, we deliver full-stack solutions tailored to your business needs.",
      date: "May 2024",
      status: "done",
      imageUrl: roadmap1,
      colorful: true,
    },
    {
      id: "1",
      title: "Cloud Infrastructure & DevOps",
      text: "Deploy and manage your applications on cloud platforms. We provide CI/CD pipelines, containerization, and infrastructure automation.",
      date: "May 2024",
      status: "progress",
      imageUrl: roadmap2,
    },
    {
      id: "2",
      title: "Enterprise Software Solutions",
      text: "Custom enterprise software designed to streamline your business operations. ERP, CRM, and workflow automation systems.",
      date: "May 2024",
      status: "done",
      imageUrl: roadmap3,
    },
    {
      id: "3",
      title: "AI & Machine Learning Integration",
      text: "Integrate AI and ML capabilities into your applications. Data analytics, predictive modeling, and intelligent automation.",
      date: "May 2024",
      status: "progress",
      imageUrl: roadmap4,
    },
  ];
  
  export const collabText =
    "With cutting-edge technology and expert development teams, we deliver software solutions that transform businesses and drive innovation.";
  
  export const collabContent = [
    {
      id: "0",
      title: "Custom Software Development",
      text: collabText,
    },
    {
      id: "1",
      title: "Expert Development Team",
    },
    {
      id: "2",
      title: "Agile Methodology",
    },
  ];
  
  export const collabApps = [
    {
      id: "0",
      title: "Figma",
      icon: figma,
      width: 26,
      height: 36,
    },
    {
      id: "1",
      title: "Notion",
      icon: notion,
      width: 34,
      height: 36,
    },
    {
      id: "2",
      title: "Discord",
      icon: discord,
      width: 36,
      height: 28,
    },
    {
      id: "3",
      title: "Slack",
      icon: slack,
      width: 34,
      height: 35,
    },
    {
      id: "4",
      title: "Photoshop",
      icon: photoshop,
      width: 34,
      height: 34,
    },
    {
      id: "5",
      title: "Protopie",
      icon: protopie,
      width: 34,
      height: 34,
    },
    {
      id: "6",
      title: "Framer",
      icon: framer,
      width: 26,
      height: 34,
    },
    {
      id: "7",
      title: "Raindrop",
      icon: raindrop,
      width: 38,
      height: 32,
    },
  ];
  
  export const pricing = [
    {
      id: "0",
      title: "Starter",
      description: "Basic software solutions, consultation",
      price: "0",
      features: [
        "Initial consultation and project assessment",
        "Basic software development services",
        "Standard support and maintenance",
      ],
    },
    {
      id: "1",
      title: "Premium",
      description: "Full development, cloud solutions, priority support",
      price: "29.99",
      features: [
        "Complete software development lifecycle",
        "Cloud infrastructure and DevOps services",
        "Priority support and dedicated team",
      ],
    },
    {
      id: "2",
      title: "Enterprise",
      description: "Custom solutions, dedicated team, 24/7 support",
      price: null,
      features: [
        "Custom enterprise software solutions",
        "Dedicated development team",
        "24/7 support and SLA guarantees",
      ],
    },
  ];
  
  export const benefits = [
    {
      id: "0",
      title: "Web Development",
      text: "Custom web applications built with React, Vue, Angular, and other modern frameworks. Responsive, fast, and scalable solutions. Frontend Development, Backend Development, Full-Stack Solutions, API Development.",
      backgroundUrl: "../../src/assets/benefits/card-1.svg",
      iconUrl: benefitIcon1,
      imageUrl: benefitImage3,
    },
    {
      id: "1",
      title: "Mobile App Development",
      text: "Native iOS and Android apps, as well as cross-platform solutions using React Native and Flutter. iOS Development, Android Development, Cross-Platform, App Maintenance.",
      backgroundUrl: "../../src/assets/benefits/card-2.svg",
      iconUrl: benefitIcon2,
      imageUrl: benefitImage3,
      light: true,
    },
    {
      id: "2",
      title: "Cloud Solutions",
      text: "Cloud infrastructure setup, migration, and management on AWS, Azure, and Google Cloud Platform. Cloud Migration, DevOps, Infrastructure Setup, Cloud Security.",
      backgroundUrl: "../../src/assets/benefits/card-3.svg",
      iconUrl: benefitIcon3,
      imageUrl: benefitImage3,
    },
    {
      id: "3",
      title: "Database Solutions",
      text: "Database design, optimization, and management for optimal performance and scalability. Database Design, Performance Optimization, Data Migration, Backup & Recovery.",
      backgroundUrl: "../../src/assets/benefits/card-4.svg",
      iconUrl: benefitIcon4,
      imageUrl: benefitImage3,
      light: true,
    },
    {
      id: "4",
      title: "Security Services",
      text: "Comprehensive security audits, penetration testing, and implementation of security best practices. Security Audits, Penetration Testing, Compliance, Security Training.",
      backgroundUrl: "../../src/assets/benefits/card-5.svg",
      iconUrl: benefitIcon1,
      imageUrl: benefitImage3,
    },
    {
      id: "5",
      title: "Performance Optimization",
      text: "Improve application speed, efficiency, and user experience through comprehensive optimization. Code Optimization, Load Testing, Caching Strategies, CDN Setup.",
      backgroundUrl: "../../src/assets/benefits/card-6.svg",
      iconUrl: benefitIcon2,
      imageUrl: benefitImage3,
    },
    {
      id: "6",
      title: "UI/UX Design",
      text: "Beautiful, intuitive user interfaces designed with user experience and conversion in mind. User Research, Wireframing, Prototyping, Design Systems.",
      backgroundUrl: "../../src/assets/benefits/card-1.svg",
      iconUrl: benefitIcon3,
      imageUrl: benefitImage3,
      light: true,
    },
    {
      id: "7",
      title: "Analytics & Reporting",
      text: "Data analytics solutions to help you make informed business decisions. Business Intelligence, Custom Dashboards, Data Visualization, Reporting Tools.",
      backgroundUrl: "../../src/assets/benefits/card-2.svg",
      iconUrl: benefitIcon4,
      imageUrl: benefitImage3,
    },
  ];
  
  export const socials = [
    {
      id: "0",
      title: "Discord",
      iconUrl: discordBlack,
      url: "#",
    },
    {
      id: "1",
      title: "Twitter",
      iconUrl: twitter,
      url: "#",
    },
    {
      id: "2",
      title: "Instagram",
      iconUrl: instagram,
      url: "#",
    },
    {
      id: "3",
      title: "Telegram",
      iconUrl: telegram,
      url: "#",
    },
    {
      id: "4",
      title: "Facebook",
      iconUrl: facebook,
      url: "#",
    },
  ];