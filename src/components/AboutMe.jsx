import React from 'react';

const AboutMe = () => {
  return (
    <section className="my-12">

      <h2 className="text-3xl font-semibold text-emerald-400">
        About Me
      </h2>

      <div className="mt-6 flex flex-col md:flex-row items-center gap-8">

        <div className="w-32 h-32 rounded-full bg-emerald-900 flex items-center justify-center text-4xl font-bold text-emerald-400 flex-shrink-0">
          CRIS
        </div>

        <div>
          <h3 className="text-2xl font-bold text-white">
            Cris R.
          </h3>
          <p className="mt-3 text-lg leading-relaxed text-gray-300">
            I am an IT student who loves to code. I spend 20% of my thinking of big ideas and 80% of my time gaslighting AI into fixing the CSS. Not yet graduated but already qualified in the art of 'Looking busy while the script runs'.
          </p>
          <div className="mt-4 flex gap-3">
            <a href="#contact"
              className="px-5 py-2 bg-emerald-600 text-white rounded-full text-sm font-semibold hover:bg-emerald-500 transition">
              Contact Me
            </a>
            <a href="#skills"
              className="px-5 py-2 border border-emerald-500 text-emerald-400 rounded-full text-sm font-semibold hover:bg-emerald-900 transition">
              My Skills
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutMe;