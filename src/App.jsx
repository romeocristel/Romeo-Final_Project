import React from 'react';
import AboutMe from './components/AboutMe';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-gray-950 text-white">

      <header className="text-center py-10 bg-emerald-700">
        <h1 className="text-5xl font-bold text-white">My Portfolio</h1>
        <p className="mt-2 text-emerald-200">Web Developer</p>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        <AboutMe />
        <Education />
        <Experience />
        <Skills />
        <Contact />
      </main>

      <footer className="text-center py-6 text-sm text-gray-500 border-t border-gray-800">
        Built with Magic + I, Me, Myself © 2026
      </footer>

    </div>
  );
}

export default App;