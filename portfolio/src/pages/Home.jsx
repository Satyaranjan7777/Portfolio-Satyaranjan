import React from 'react';
import MainLayout from '../layouts/MainLayout';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Projects from '../sections/Projects';
import Experience from '../sections/Experience';
import GitHub from '../sections/GitHub';
import Terminal from '../sections/Terminal';
import Contact from '../sections/Contact';

const Home = () => {
  return (
    <MainLayout>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <GitHub />
      <Terminal />
      <Contact />
    </MainLayout>
  );
};

export default Home;
