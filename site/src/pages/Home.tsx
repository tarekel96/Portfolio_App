import { Seo } from '../components/Seo';
import { Hero } from '../sections/Hero';
import { About } from '../sections/About';
import { SelectedWork } from '../sections/SelectedWork';
import { Experience } from '../sections/Experience';
import { Skills } from '../sections/Skills';
import { Education } from '../sections/Education';
import { Contact } from '../sections/Contact';
import { site } from '../content';

export default function Home() {
  return (
    <>
      <Seo title={site.title} exact path="/" />
      <Hero />
      <About />
      <SelectedWork />
      <Experience />
      <Skills />
      <Education />
      <Contact />
    </>
  );
}
