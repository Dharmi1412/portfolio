import React from 'react';
import Navbar from './Navbar';
import Home from './Home';
import About from './About';
import './index.css';
import Skill from './Skill';
import Section from './Section';
import Projects from './Projects';
import Footer from './Footer';

function App() {
  return (
    <div>
      <Navbar />
      <main>
        <Home />
        <About />
        <Skill />
        <Section />
        <Projects />
        <Footer />
      </main>
    </div>
  );
}

export default App;
