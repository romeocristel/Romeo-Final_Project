import React from 'react';

const Education = () => {
  return (
    <section className="my-12">

      <h2 className="text-3xl font-semibold text-emerald-400">
        Education
      </h2>

      <div className="mt-6 ml-4 border-l-2 border-emerald-800">

        <div className="relative pl-8 pb-10">
          <div className="absolute left-[-9px] top-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-gray-950" />
          <span className="text-xs font-semibold text-emerald-500 uppercase tracking-wider">
            2023 – Present
          </span>
          <h3 className="text-xl font-bold mt-1 text-white">
            Bachelor of Science in Information Technology
          </h3>
          <p className="text-emerald-400 font-medium text-sm mt-0.5">
            University of the Cordilleras
          </p>
          <p className="mt-2 text-sm leading-relaxed text-gray-400">
             BSIT Student: 30% Coding, 70% Searching 'How to fix this error' on Youtube. My code doesn't just run, it vibes.
          </p>
        </div>

        <div className="relative pl-8">
          <div className="absolute left-[-9px] top-1 w-4 h-4 rounded-full bg-emerald-800 border-2 border-gray-950" />
          <span className="text-xs font-semibold text-emerald-500 uppercase tracking-wider">
            2021 – 2023
          </span>
          <h3 className="text-xl font-bold mt-1 text-white">
            Senior High School — HUMSS Strand
          </h3>
          <p className="text-emerald-400 font-medium text-sm mt-0.5">
            Fort Del Pilar National High School
          </p>
          <p className="mt-2 text-sm leading-relaxed text-gray-400">
            Graduated as the Main Character. Graduated Best in Everything (Source: Trust me, bro). 
          </p>
        </div>

      </div>
    </section>
  );
};

export default Education;