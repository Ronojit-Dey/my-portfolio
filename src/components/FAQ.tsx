"use client";

import { ChevronDown } from "lucide-react";
import FramedBox from "@/ui/FramedBox";

// Your targeted, professional FAQ data array
const portfolioFaqs = [
  {
    question: "Who is Ranajit Dey?",
    answer: "I'm a Data Analyst and Operations Executive based in Kolkata, India, with hands-on experience in Python, SQL, data visualization, web QA, SEO optimization, and analytics. I enjoy building data-driven solutions that solve real business problems."
  },
  {
    question: "What technologies do you use?",
    answer: "I primarily work with Python, SQL, PostgreSQL, MySQL, Power BI, Excel, Pandas, NumPy, FastAPI, Git, Google Analytics (GA4), Google Tag Manager, and Search Console."
  },
  {
    question: "Do you have industry experience?",
    answer: "Yes. I currently work as an Operations Executive where I perform website quality assurance, SEO audits, production testing, analytics tracking, cross-platform validation, and collaborate with developers to improve digital products."
  },
  {
    question: "Which data analysis tools do you know?",
    answer: "I work with Python, SQL, Power BI, Excel, Pandas, NumPy, Plotly, Matplotlib, PostgreSQL, and MySQL to analyze, visualize, and communicate data insights."
  },
  {
    question: "Do you have experience with QA testing?",
    answer: "Yes. I perform web and mobile QA testing, black-box testing, cross-browser validation, bug reporting, production verification, and regression testing to ensure high-quality software releases."
  },
  {
    question: "Do you use AI in your workflow?",
    answer: "Yes. I use AI tools like ChatGPT, Claude, Gemini, and DeepSeek to assist with debugging, documentation, SQL generation, workflow automation, and productivity while always validating outputs before implementation."
  },
  {
    question: "What databases have you worked with?",
    answer: "I've worked with PostgreSQL, MySQL, SQLAlchemy, and DBeaver for database design, querying, analysis, and data management across multiple analytics projects."
  },
  {
    question: "How can I contact you?",
    answer: "You can reach me through the contact form on this website or connect with me via LinkedIn or email. I'm always open to discussing opportunities."
  },
  {
    question: "Why should someone hire you?",
    answer: "I combine technical analytics skills with real industry experience in operations, quality assurance, SEO, and data reporting. I focus on building practical solutions, communicating insights clearly, and continuously improving through learning and hands-on projects."
  }
];

export default function FAQ() {
  return (
    // <section className="py-margin-md md:py-margin-lg max-w-5xl mx-auto px-4" id="faq">
      <section className="py-margin-md md:py-margin-lg w-full max-w-6xl mx-auto px-4 md:px-margin-md" id="faq">
      <h2 className="font-display text-headline-sm md:text-headline-lg uppercase mb-6 border-l-8 border-black pl-4 tracking-tight">
        FAQ SECTION 
      </h2>

      {/* Tightened row spacing for vertical efficiency */}
      <div className="space-y-3">
        {portfolioFaqs.map((entry) => (
          <FramedBox
            as="details"
            key={entry.question}
            className="group open:bg-surface-container-low transition-all [&]:p-0 w-full"
          >
            {/* Clean, fully responsive padding and scalable text sizing */}
            <summary className="list-none p-3 md:p-4 cursor-pointer flex justify-between items-center font-display text-body-lg md:text-headline-md uppercase gap-4 select-none">
              <span className="leading-tight pr-2">{entry.question}</span>
              <ChevronDown className="shrink-0 w-5 h-5 group-open:rotate-180 transition-transform text-black" />
            </summary>
            
            {/* Body inner text padding optimization */}
            <div className="px-3 pb-3 md:px-4 md:pb-4 font-body text-body-sm md:text-body-md text-gray-800 border-t-2 border-dashed border-black/10 pt-2 open:animate-fadeIn">
              {entry.answer}
            </div>
          </FramedBox>
        ))}
      </div>
    </section>
  );
}