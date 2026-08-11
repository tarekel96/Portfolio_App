import { Seo } from '../components/Seo';
import { Hero } from '../sections/Hero';
import { About } from '../sections/About';
import { Expertise } from '../sections/Expertise';
import { SelectedWork } from '../sections/SelectedWork';
import { Experience } from '../sections/Experience';
import { Contact } from '../sections/Contact';
import { site } from '../content';

export default function Home() {
  return (
    <>
      <Seo title={site.title} exact path="/" />
      <Hero />
      <About />
      <Expertise />
      <SelectedWork />
      <Experience />
      <Contact />
    </>
  );
}
