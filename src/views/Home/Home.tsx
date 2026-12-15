import AboutMeSection from './AboutMeSection';
import ExperienceSection from './ExperienceSection';
// import ContactMeSection from './ContactMeSection';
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
