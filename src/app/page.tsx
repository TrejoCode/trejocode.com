import JsonLd from 'components/seo';
import Banner from 'features/home/Banner';
import Services from 'features/home/Services';
import About from 'features/home/About';
import Projects from 'features/home/Projects';
import ContactCTA from 'features/home/ContactCTA';
import { HOME_DESCRIPTION } from 'config/site';
import { buildMetadata } from 'config/metadata';
import { homeStructuredData } from 'config/structured-data';

export const metadata = buildMetadata({ path: '/', description: HOME_DESCRIPTION });

const Index = () => (
  <>
    <JsonLd data={homeStructuredData} />
    <Banner />
    <Services />
    <About />
    <Projects />
    <ContactCTA />
  </>
);

export default Index;
