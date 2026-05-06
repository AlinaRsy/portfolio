import { Particle } from "./components/particle/Particle";
import { Footer } from "./layout/footer/Footer";
import { Header } from "./layout/header/Header";
import { Mail } from "./layout/sections/mail/Mail";
import { Main } from "./layout/sections/main/Main";
import { Projects } from "./layout/sections/projects/Projects";
import { Stack } from "./layout/sections/stack/Stack";
import AnimatedCursor from "react-animated-cursor";
function App() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Particle />
      <AnimatedCursor
      innerSize={8}
      outerSize={8}
      color='232, 0, 0'
      outerAlpha={0.2}
      innerScale={0.7}
      outerScale={8}
      clickables={[
        'a',
        'input[type="text"]',
        'input[type="email"]',
        'input[type="number"]',
        'input[type="submit"]',
        'input[type="image"]',
        'label[for]',
        'select',
        'textarea',
        'button',
        '.link'
      ]}
    />
      <Header onNavigate={scrollToSection} />
      <Main id="main" />
      <Stack id="stack" />
      <Projects id="projects" />
      <Mail id="mail" />
      <Footer onNavigate={scrollToSection} />
    </>
  );
}

export default App;
