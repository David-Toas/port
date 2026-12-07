"use client";

import React, { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import { BsArrowUpRight, BsGithub } from "react-icons/bs";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import Link from "next/link";
import Image from "next/image";
import WorkSliderBtns from "@/components/WorkSliderBtns";

const projects = [
  {
    num: "01",
    category: "FullStack & Telematics Project",
    title: "La Planta Prime",
    description:
      "La Planta Prime is a luxury fleet charter, executive chauffeur dispatch, and real-time GPS telematics platform built for VIP mobility in Nigeria. It features live vehicle tracking over TCP/GPRS and SMS fallback, Paystack payment settlement, automated PDF reservation passes with QR verification, and a dedicated operations dashboard powered by role-based access control.",
    stack: [
      { name: "Next.js" },
      { name: "Tailwind.css" },
      { name: "React.js" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "Supabase" },
      { name: "Paystack" },
      { name: "Google Maps API" },
    ],
    image: "/assets/work/La-Planta.png",
    live: "https://la-planta-gules.vercel.app/",
    github: "https://github.com/David-Toas/La-planta/tree/main/frontend",
  },
  {
    num: "02",
    category: "Fullstack",
    title: "Media-Buyer",
    description:
      "Built a high-converting media buying platform that streamlines the process of obtaining professional advertising strategies and campaign plans. The application features a modern, conversion-focused landing page, service showcase, lead-capture workflows, and responsive user experience designed to help businesses connect with expert media buyers efficiently. Developed with a strong emphasis on performance, clean UI/UX, and scalable frontend architecture, delivering a seamless experience across desktop and mobile devices. The project demonstrates expertise in modern web development, responsive design, and marketing-focused product implementation.",
    stack: [
      { name: "Next.js" },
      { name: "Tailwind.css" },
      { name: "React.js" },
      { name: "JavaScript" },
    ],
    image: "/assets/work/media.png",
    live: "https://www.media-buyer.net/",
    github: "https://github.com/David-Toas/second-copy-clone",
  },
  {
    num: "03",
    category: "Fullstack",
    title: "Media-Buyer",
    description:
      "Built a high-converting media buying platform that streamlines the process of obtaining professional advertising strategies and campaign plans. The application features a modern, conversion-focused landing page, service showcase, lead-capture workflows, and responsive user experience designed to help businesses connect with expert media buyers efficiently. Developed with a strong emphasis on performance, clean UI/UX, and scalable frontend architecture, delivering a seamless experience across desktop and mobile devices. The project demonstrates expertise in modern web development, responsive design, and marketing-focused product implementation.",
    stack: [
      { name: "Next.js" },
      { name: "Tailwind.css" },
      { name: "React.js" },
      { name: "JavaScript" },
    ],
    image: "/assets/work/media.png",
    live: "https://www.media-buyer.net/",
    github: "https://github.com/David-Toas/second-copy-clone",
  },
  {
    num: "04",
    category: "Backend",
    title: "Phoenix NGO",
    description:
      "Phoenix NGO is a full-stack NGO management platform designed to streamline nonprofit operations by centralizing donor management, fundraising campaigns, volunteer coordination, and impact tracking within a single digital ecosystem. The application enables organizations to manage donations, monitor campaign progress, engage supporters, and maintain transparent records through an intuitive and responsive user interface. Built with a modern web architecture, it emphasizes operational efficiency, accountability, and data-driven decision-making for nonprofit organizations. The platform helps NGOs strengthen donor relationships, improve resource management, and amplify their social impact through scalable digital tools.",
    stack: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "JavaScript" },
      { name: "MongoDB" },
      { name: "Swagger" },
    ],
    image: "/assets/work/Phoenix.png",
    live: "https://phoenix-ngo.vercel.app/",
    github: "https://github.com/David-Toas/NGO-Management-System",
  },
  {
    num: "05",
    category: "Frontend",
    title: "GemCommerce",
    description:
      "GemCommerce is a modern full-stack e-commerce platform built to deliver a fast, scalable, and seamless online shopping experience. The application features product discovery, dynamic product pages, shopping cart functionality, and a streamlined checkout flow, all wrapped in a responsive and user-friendly interface. Developed with a modern web stack, it leverages server-side rendering and optimized data fetching to ensure excellent performance, SEO, and accessibility across devices. The project demonstrates expertise in building production-ready e-commerce solutions, combining intuitive UI/UX design with robust frontend architecture and scalable development practices.",
    stack: [
      { name: "Next.js" },
      { name: "Tailwind.css" },
      { name: "React.js" },
    ],
    image: "/assets/work/Gemcommerce.png",
    live: "https://gem-commerce-ashen.vercel.app/",
    github: "https://github.com/David-Toas/GemCommerce",
  },
  {
    num: "06",
    category: "Frontend",
    title: "Hoobank",
    description:
      "Hoobank is a modern banking interface concept built with React and Next.js, featuring a clean account dashboard, transaction views, and authentication flows. Built to explore fintech UI patterns in a polished, responsive frontend.",
    stack: [
      { name: "Next.js" },
      { name: "Tailwind.css" },
      { name: "React.js" },
    ],
    image: "/assets/work/thumb5.png",
    live: "https://hoobank-ebon-seven.vercel.app/",
    github: "https://github.com/David-Toas/Hoobank",
  },
  {
    num: "07",
    category: "FullStack",
    title: "Tinkteq",
    description:
      "Tinkteq is a real-time collaboration interface built with Next.js and WebSockets, featuring live messaging and synchronized workspace views. Built to explore real-time state management and socket-based communication in a modern frontend stack.",
    stack: [
      { name: "Next.js" },
      { name: "Tailwind.css" },
      { name: "WebSocket" },
      { name: "React.js" },
    ],
    image: "/assets/work/thumb3.png",
    live: "https://tinkteq.vercel.app/",
    github: "https://github.com/David-Toas/Tinkteq",
  },
  {
    num: "08",
    category: "Frontend",
    title: "Toas Shop",
    description:
      "Toas Shop is a frontend e-commerce build using Next.js and Tailwind CSS, featuring product browsing, cart functionality, and a responsive, mobile-first checkout flow.",
    stack: [
      { name: "Next.js" },
      { name: "Tailwind.css" },
      { name: "React.js" },
    ],
    image: "/assets/work/thumb2.png",
    live: "https://toas-e-commerce-website.vercel.app/",
    github: "https://github.com/David-Toas/e_commerce_website",
  },
  {
    num: "09",
    category: "Frontend",
    title: "Elevault",
    description:
      "Elevault is a fintech platform redefining personal savings through intelligent vault-based money management. The platform enables users to create dedicated financial vaults for budgeting, expenses, and savings goals while earning daily compounded interest in a secure, mobile-first ecosystem. By combining automation, financial organization, and user-friendly design, Elevault delivers a smarter and more personalized digital banking experience.",
    stack: [{ name: "Html 5" }, { name: "Css 3" }, { name: "Javascript" }],
    image: "/assets/work/homepage.png",
    live: "https://elevault.vercel.app/",
    github: "https://github.com/David-Toas/Elevault",
  },
  {
    num: "10",
    category: "Frontend",
    title: "Edusity",
    description:
      "Edusity is an educational platform interface built with vanilla JavaScript, HTML, and CSS, featuring course browsing and a responsive, navigation-focused layout built without a frontend framework.",
    stack: [{ name: "Html 5" }, { name: "Css 3" }, { name: "Javascript" }],
    image: "/assets/work/thumb1.png",
    live: "https://toas-uni.vercel.app/",
    github: "https://github.com/David-Toas/Toas-Uni",
  },

  {
    num: "11",
    category: "Frontend",
    title: "Homeland",
    description:
      "Homeland is a real estate listings interface built with vanilla JavaScript, HTML, and CSS, featuring property search, filtering, and a responsive browsing experience.",
    stack: [{ name: "Html 5" }, { name: "Css 3" }, { name: "Javascript" }],
    image: "/assets/work/thumb4.png",
    live: "https://real-estate-toas.vercel.app/",
    github: "https://github.com/David-Toas/Real-Estate",
  },
];

const Work = () => {
  const [project, setProject] = useState(projects[0]);

  const handleSlideChange = (swiper) => {
    // get current slide
    const currentIndex = swiper.activeIndex;
    // update project state based on current slide index
    setProject(projects[currentIndex]);
  };
  return (
    <section className="min-h-[80vh] flex flex-col justify-center py-12 xl:px-0">
      <div className="container mx-auto mb-3">
        <div className="flex flex-col xl:flex-row xl:gap-[30px]">
          <div className="w-full xl:w-[50%] xl:h-[468px] flex flex-col xl:justify-between order-2 xl:order-none">
            <div className="flex flex-col gap-[30px] h-[50%]">
              {/* outline non */}
              <div className="font-mono text-8xl leading-none font-extrabold text-transparent text-outline">
                {project.num}
              </div>
              {/* project categpry */}
              <h2 className="text-[42px] font-bold leading-none text-content capitalize">
                {project.category} project
              </h2>
              {/* project description */}
              <p className="text-content-muted">{project.description}</p>
              {/* stack */}
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((item) => {
                  return (
                    <li
                      key={item.name}
                      className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-sm text-content-muted"
                    >
                      {item.name}
                    </li>
                  );
                })}
              </ul>
              {/* border */}
              <div className="border-b border-line"></div>
              {/* buttons */}
              <div className="flex items-center gap-4">
                {/* Live project button */}
                <Link
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} — open live site`}
                >
                  <TooltipProvider delayDuration={100}>
                    <Tooltip>
                      <TooltipTrigger className="w-[70px] h-[70px] rounded-full border border-line bg-surface flex justify-center items-center group transition-colors duration-200 hover:border-accent hover:bg-surface-2">
                        <BsArrowUpRight className="text-content text-3xl transition-colors duration-200 group-hover:text-accent" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Live project</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </Link>
                {/* github project button */}
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} — open GitHub repository`}
                >
                  <TooltipProvider delayDuration={100}>
                    <Tooltip>
                      <TooltipTrigger className="w-[70px] h-[70px] rounded-full border border-line bg-surface flex justify-center items-center group transition-colors duration-200 hover:border-accent hover:bg-surface-2">
                        <BsGithub className="text-content text-3xl transition-colors duration-200 group-hover:text-accent" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Github Repository</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </Link>
              </div>
            </div>
          </div>
          <div className="w-full xl:w-[50%]">
            <Swiper
              spaceBetween={30}
              slidesPerView={1}
              className="xl:h-[420px] mb-12 rounded-lg"
              onSlideChange={handleSlideChange}
            >
              {projects.map((project) => {
                return (
                  <SwiperSlide key={project.num}>
                    <div className="h-[468px] relative flex justify-center items-center rounded-lg border border-line bg-surface">
                      {/* image */}
                      <div className="relative w-full h-full">
                        <Image
                          src={project.image}
                          fill
                          sizes="(max-width: 1200px) 100vw, 50vw"
                          className="object-contain"
                          alt={`${project.title} screenshot`}
                        />
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
              {/* slider buttons */}
              <WorkSliderBtns
                containerStyles="flex gap-[480px] absolute right-0 bottom-[calc(50%_-_22px)] xl:buttom-0 z-20 w-full justify-between xl:w-max xl:justify-none"
                btnStyles="bg-accent hover:bg-accent-hover text-primary text-[22px] w-[44px] h-[44px] flex justify-center items-center transition-colors duration-200 rounded-full"
              />
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
