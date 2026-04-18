import React, { useState, useEffect, useRef } from 'react';

const skillGroups = [
  {
    category: "Frontend",
    icon: "🖥️",
    skills: [
      { name: "React JS", level: 80 },
      { name: "Tailwind CSS", level: 85 },
      { name: "JavaScript", level: 78 },
      { name: "HTML & CSS", level: 90 },
    ],
  },
  {
    category: "Backend",
    icon: "⚙️",
    skills: [
      { name: "Laravel (PHP)", level: 75 },
      { name: "MySQL", level: 70 },
      { name: "REST APIs", level: 72 },
      { name: "Node.js", level: 55 },
    ],
  },
  {
    category: "Tools & Other",
    icon: "🛠️",
    skills: [
      { name: "Git & GitHub", level: 80 },
      { name: "VS Code", level: 90 },
      { name: "Figma", level: 60 },
      { name: "Data Mining", level: 65 },
    ],
  },
];

const SkillBar = ({ name, level }) => {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(level), 100);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [level]);

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium text-gray-300">
          {name}
        </span>
        <span className="text-xs font-semibold text-emerald-400">
          {level}%
        </span>
      </div>
      <div className="h-2 rounded-full overflow-hidden bg-gray-700">
        <div
          className="h-full bg-emerald-500 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
};

const Skills = () => {
  return (
    <section className="my-12">

      <h2 className="text-3xl font-semibold text-emerald-400">
        Skills
      </h2>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {skillGroups.map((group, i) => (
          <div
            key={i}
            className="rounded-2xl p-6 border bg-gray-900 border-gray-800"
          >
            <div className="flex items-center gap-2 mb-5">
              <span className="text-2xl">{group.icon}</span>
              <h3 className="font-bold text-lg text-white">
                {group.category}
              </h3>
            </div>
            {group.skills.map((skill) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                level={skill.level}
              />
            ))}
          </div>
        ))}
      </div>

    </section>
  );
};

export default Skills;