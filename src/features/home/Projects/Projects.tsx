import SectionHeading from 'components/ui/SectionHeading';
import ProjectCard from './ProjectCard';
import { PROJECTS } from './Projects.data';
import { INITIAL_LIMIT } from './Projects.constants';
import { projectsStyles as styles, SHOW_ALL_ID } from './Projects.styles';

const Projects = () => (
  <section id="proyectos" className={styles.section}>
    <div className={styles.container}>
      <SectionHeading
        title="Proyectos"
        description="Colección de proyectos en los que he trabajado en mi trayectoria como desarrollador, esto es lo que hago y amo hacer."
      />
      <div className={styles.grid}>
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.title} {...project} isExtra={index >= INITIAL_LIMIT} />
        ))}
      </div>
      {PROJECTS.length > INITIAL_LIMIT && (
        <div className={styles.showAllWrapper}>
          <input id={SHOW_ALL_ID} type="checkbox" className={styles.checkbox} />
          <label htmlFor={SHOW_ALL_ID} className={styles.showAll}>
            Mostrar todos los proyectos
          </label>
        </div>
      )}
    </div>
  </section>
);

export default Projects;
