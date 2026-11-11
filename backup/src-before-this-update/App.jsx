import { MotionConfig } from 'framer-motion';
import Nav from './components/Nav.jsx';
import Cursor from './components/Cursor.jsx';
import Hero from './sections/Hero.jsx';
import { About, Education, Projects, Experience, Certifications, Skills, Contact, Footer } from './sections/Sections.jsx';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-bg">Skip to content</a>
      <Cursor />
      <Nav />
      <main id="main">
        <Hero /><About /><Education /><Projects /><Experience /><Certifications /><Skills /><Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
