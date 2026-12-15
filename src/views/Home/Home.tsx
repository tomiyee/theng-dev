import AboutMeSection from './AboutMeSection';
// import ContactMeSection from './ContactMeSection';
import ExperienceSection from './ExperienceSection';
import ProjectsSection from './ProjectsSection';

const Home: React.FC = () => {
  return (
    <main>
      <AboutMeSection />
      <ExperienceSection />
      <ProjectsSection />
      {/* <ContactMeSection /> */}
    </main>
  );
};

export default Home;
