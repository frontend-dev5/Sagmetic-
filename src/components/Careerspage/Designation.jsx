
import React, { useState, useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { MapPin, CalendarDays } from "lucide-react";

const jobs = [
    {
        id: 1,
        title: "PHP Developer",
        location: "Mohali",
        experience: "1-2 years",
        description:
            "To meet client needs, you'll help design, develop, and maintain web applications in collaboration with cross-functional teams. We're seeking a PHP Developer with a solid grasp of both backend and frontend technologies, and a passion for web development.",

        responsibilities: [
            "Enhance application performance and user experience by debugging and troubleshooting technical issues.",
            "Ensure efficient data storage and retrieval using databases like MySQL and MongoDB.",
            "Connect with third-party services and applications through the design and integration of REST APIs.",
            "Deliver custom website solutions using CMS platforms like WordPress and Shopify.",
            "Build dynamic web applications by developing, testing, and maintaining them with PHP.",
        ],

        qualifications: [
            "Skilled in implementing REST APIs to enable seamless integration with other services.",
            "Proficient in JavaScript with experience using libraries like jQuery.",
            "Experienced in managing and optimizing data using MySQL and MongoDB databases.",
            "Capable of developing and customizing websites on platforms like WordPress and Shopify.",
            "Strong PHP skills with experience in Laravel or similar frameworks.",
        ],
    },
    {
        id: 2,
        title: "Executive Assistant to Director",
        location: "Mohali",
        experience: "2-4 years",
        description:
            "We are looking for an organized and proactive Executive Assistant to support the Director with daily administrative tasks, scheduling, coordination, and communication.",

        responsibilities: [
            "Manage calendars, meetings, and appointments.",
            "Coordinate internal and external communications.",
            "Prepare reports, presentations, and meeting documents.",
            "Handle confidential information professionally.",
        ],

        qualifications: [
            "Excellent verbal and written communication skills.",
            "Strong organizational and time-management abilities.",
            "Proficiency in MS Office and Google Workspace.",
            "Previous experience in an executive support role.",
        ],
    },
    {
        id: 3,
        title: "Project Manager",
        location: "Mohali",
        experience: "5-8 years",
        description:
            "We are looking for an experienced Project Manager to plan, coordinate, and deliver projects while ensuring timelines, budgets, and quality standards are met.",

        responsibilities: [
            "Plan and manage project timelines and deliverables.",
            "Coordinate with development and business teams.",
            "Monitor project progress and manage risks.",
            "Communicate project updates to stakeholders.",
        ],

        qualifications: [
            "Strong project management and leadership skills.",
            "Experience managing cross-functional teams.",
            "Excellent communication and problem-solving skills.",
            "Experience with project management tools.",
        ],
    },
    {
    id: 4,
    title: "Social Media Manager",
    location: "Mohali",
    experience: "4-6 years",
    description:
        "We are looking for a creative and results-driven Social Media Manager to develop, implement, and manage social media strategies across multiple platforms. The ideal candidate should have strong content planning, audience engagement, and campaign management skills.",

    responsibilities: [
        "Develop and implement effective social media strategies across platforms like Instagram, Facebook, LinkedIn, and Twitter.",
        "Create, schedule, and publish engaging content, including posts, reels, stories, and campaigns.",
        "Monitor social media accounts, engage with followers, and manage online communities.",
        "Analyze social media performance and prepare reports using relevant analytics tools.",
        "Stay updated with the latest social media trends, algorithms, and industry developments.",
    ],

    qualifications: [
        "4-6 years of experience in social media management or digital marketing.",
        "Strong knowledge of social media platforms and their algorithms.",
        "Experience with content creation, planning, and scheduling tools.",
        "Excellent communication, creativity, and copywriting skills.",
        "Ability to analyze campaign performance and optimize social media strategies.",
    ],
},

{
    id: 5,
    title: "PPC Specialist",
    location: "Mohali",
    experience: "2-4 years",
    description:
        "We are seeking a skilled PPC Specialist to manage and optimize paid advertising campaigns across digital platforms. The ideal candidate should have experience in Google Ads, Meta Ads, keyword research, campaign optimization, and performance analysis.",

    responsibilities: [
        "Plan, create, and manage PPC campaigns across Google Ads and social media advertising platforms.",
        "Conduct keyword research and competitor analysis to identify advertising opportunities.",
        "Monitor campaign performance, budgets, conversions, and return on ad spend (ROAS).",
        "Optimize ad copies, landing pages, bidding strategies, and audience targeting.",
        "Prepare performance reports and implement strategies to improve campaign results.",
    ],

    qualifications: [
        "2-4 years of experience in PPC and paid advertising campaign management.",
        "Proficiency in Google Ads, Google Analytics, and Meta Ads Manager.",
        "Strong understanding of keyword research, bidding, and conversion tracking.",
        "Experience with budget management and campaign optimization.",
        "Strong analytical skills with the ability to improve ROI and campaign performance.",
    ],
},
];

export default function Designation() {
    const [expandedJob, setExpandedJob] = useState(1);

    const contentRefs = useRef({});

    useLayoutEffect(() => {
        jobs.forEach((job) => {
            const element = contentRefs.current[job.id];

            if (!element) return;

            if (job.id === 1) {
                gsap.set(element, {
                    height: "auto",
                    opacity: 1,
                    overflow: "hidden",
                });
            } else {
                gsap.set(element, {
                    height: 0,
                    opacity: 0,
                    overflow: "hidden",
                });
            }
        });

        return () => {
            Object.values(contentRefs.current).forEach((element) => {
                if (element) gsap.killTweensOf(element);
            });
        };
    }, []);

    const closeAnimation = (element) => {
        if (!element) return;

        gsap.killTweensOf(element);

        const currentHeight = element.getBoundingClientRect().height;

        gsap.set(element, {
            height: currentHeight,
            overflow: "hidden",
        });

        gsap.to(element, {
            height: 0,
            opacity: 0,
            duration: 0.55,
            ease: "power2.inOut",
            overwrite: true,
        });
    };

    const toggleJob = (id) => {
        const isOpen = expandedJob === id;

        if (isOpen) {
            const element = contentRefs.current[id];

            closeAnimation(element);
            setExpandedJob(null);

            return;
        }


        if (expandedJob !== null) {
            const previousElement = contentRefs.current[expandedJob];

            closeAnimation(previousElement);
        }


        const element = contentRefs.current[id];

        if (!element) return;

        gsap.killTweensOf(element);


        const currentHeight = element.getBoundingClientRect().height;

        gsap.set(element, {
            height: currentHeight,
            overflow: "hidden",
        });


        setExpandedJob(id);

        const targetHeight = element.scrollHeight;

        gsap.to(element, {
            height: targetHeight,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            overwrite: true,

            onComplete: () => {
                gsap.set(element, {
                    height: "auto",
                    overflow: "visible",
                });
            },
        });
    };

    return (
        <section className=" bg-white max-md:pb-[50px] max-lg:pb-[70px] max-2xl:pb-[100px] pb-[120px]">
           <div className="container">
            <div className=" space-y-7" >

                {jobs.map((job) => {
                    const isExpanded = expandedJob === job.id;

                    return (
                        <article
                            key={job.id}
                            className={`font-montserrat rounded-xl border border-[#DC2D261C] bg-white max-md:p-5 p-8  transition-shadow duration-300 ${isExpanded
                                    ? "hover:shadow-[60px_36px_94px_0px_#0126391C]"
                                    : "hover:shadow-md"
                                }`}
                        >

                            {/* Header */}
                            <div className="font-montserrat flex items-center justify-between gap-3">

                                <h6 className="h6-22 font-semibold text-[#DC2D26]">
                                    {job.title}
                                </h6>

                                <button
                                    type="button"
                                    onClick={() => toggleJob(job.id)}
                                    aria-expanded={isExpanded}
                                    aria-controls={`job-content-${job.id}`}
                                    className="shrink-0 max-md:text-[12px] max-xl:text-[14px] max-3xl:text-[17px] text-[18px] font-medium text-[#DC2D26] underline underline-offset-2 hover:text-[#DC2D26]/[0.8]"
                                >
                                    {isExpanded ? "Read Less" : "Read More"}
                                </button>

                            </div>

                            {/* Job Information */}
                            <div className="mt-1.5 flex  font-montserrat font-medium flex-wrap items-center gap-3 max-md:text-[14px] max-xl:text-[16px] max-3xl:text-[17px] text-[18px] text-black">

                                <span className="flex items-center gap-1">
                                    <MapPin size={13} />
                                    {job.location}
                                </span>

                                <span className="flex items-center gap-1">
                                    <CalendarDays size={13} />
                                    {job.experience}
                                </span>

                            </div>

                            {/* GSAP ANIMATED CONTENT */}
                            <div
                                id={`job-content-${job.id}`}
                                ref={(el) => {
                                    contentRefs.current[job.id] = el;
                                }}
                                className="overflow-hidden"
                            >

                                <div className="mt-9">

                                    {/* Description */}
                                    <p className="mb-2 max-xl:text-[18px]  text-[20px] font-semibold text-black ">
                                        Job Description:
                                    </p>

                                    <p className="text-[16px] text-[#807F7F]">
                                        {job.description}
                                    </p>

                                    {/* Responsibilities */}
                                    <p className=" mt-5 mb-2 max-xl:text-[18px]  text-[20px] font-semibold text-black ">
                                        Key Responsibilities:
                                    </p>

                                    <ul className="space-y-1.5">
                                        {job.responsibilities.map((item, index) => (
                                            <li
                                                key={index}
                                                className="flex gap-2  leading-relaxed text-[16px] text-[#807F7F]"
                                            >
                                                <span className="text-[#DC2D26]">▸</span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    {/* Qualifications */}
                                    <p className=" mt-5 mb-2 max-xl:text-[18px]  text-[20px] font-semibold text-black ">
                                        Required Skills and Qualifications:
                                    </p>

                                    <ul className="space-y-1.5">
                                        {job.qualifications.map((item, index) => (
                                            <li
                                                key={index}
                                                className="flex gap-2  leading-relaxed text-[16px] text-[#807F7F]"
                                            >
                                                <span className="text-[#DC2D26]">▸</span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    {/* Apply Button */}
                                    <a 
                                        href="#"
                                        className=" cta mt-7 rounded-full bg-[#DC2D26] px-5 py-2.5 text-[16px] font-medium text-white pointer"
                                    >
                                        Apply Now
                                    </a>

                                </div>

                            </div>

                        </article>
                    );
                })}

            </div>
            </div>
        </section>
    );
}
