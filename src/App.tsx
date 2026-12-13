import '@fontsource-variable/schibsted-grotesk';
import '@fontsource-variable/source-sans-3';
import './styles/tokens.css';
import './styles/global.css';

import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';
import { ConnectButton } from './components/ConnectButton/ConnectButton';
import { Footer } from './components/Footer/Footer';
import { Header } from './components/Header/Header';
import { useTheme } from './hooks/useTheme';
import { AboutSection } from './sections/AboutSection/AboutSection';
import { ContactSection } from './sections/ContactSection/ContactSection';
import { EducationSection } from './sections/EducationSection/EducationSection';
import { ExperienceSection } from './sections/ExperienceSection/ExperienceSection';
import { HeroSection } from './sections/HeroSection/HeroSection';
import { SkillsSection } from './sections/SkillsSection/SkillsSection';
import { WorkSection } from './sections/WorkSection/WorkSection';

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <Header theme={theme} onToggleTheme={toggleTheme} />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <WorkSection />
          <ExperienceSection />
          <EducationSection />
          <ContactSection />
        </main>

        <Footer />
        <ConnectButton />
      </MotionConfig>
    </LazyMotion>
  );
}
