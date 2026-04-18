import React from 'react';

const experiences = [
  {
    role: "Full-Stack Problem Solver",
    company: "Self-employed",
    period: "2023 – Present",
    bullets: [
      "Mastered the workflow of identifying a bug, asking ChatGPT to fix it and then asking a second AI to explain why the first one failed.",
      "Considtently met deadlines by working at the speed of my internet connection rather than the speed of my typing.",
      "Achieved a 0% error rate by simply deleting the code that didn't work.",
    ],
  },
  {
    role: "Senior Prompt Architect",
    company: "Freelance",
    period: "2025 – Present",
    bullets: [
      "Achieved a 100% success rate in looking busy while my servant did the heavy lifting.",
      "Achieved a 10,000 WPM typing speed thanks to the magic of copypasta and zero shame.",
      "Wrote my own prompts that were so good, even the AI was impressed and refused to work without them.",
    ],
  },
];

const Experience = () => {
  return (
    <section className="my-12">

      <h2 className="text-3xl font-semibold text-emerald-400">
        Experience
      </h2>

      <div className="mt-6 flex flex-col gap-6">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="rounded-2xl p-6 border bg-gray-900 border-gray-800 hover:border-emerald-700 transition"
          >
            <div className="flex justify-between items-start flex-wrap gap-2">
              <div>
                <h3 className="text-xl font-bold text-white">
                  {exp.role}
                </h3>
                <p className="text-emerald-400 font-medium text-sm mt-0.5">
                  {exp.company}
                </p>
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-900 text-emerald-300">
                {exp.period}
              </span>
            </div>

            <ul className="mt-4 flex flex-col gap-2">
              {exp.bullets.map((bullet, i) => (
                <li key={i} className="text-sm flex items-start gap-2 text-gray-300">
                  <span className="text-emerald-500 mt-0.5">▸</span>
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Experience;