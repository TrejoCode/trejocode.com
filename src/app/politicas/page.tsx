import Policies from 'features/legal/Policies';
import { buildMetadata } from 'config/metadata';

export const metadata = buildMetadata({
  path: '/politicas',
  title: 'Política de privacidad',
  description:
    'Política de privacidad de Trejocode: qué información se recoge, cómo se usa y cómo se protegen tus datos.',
});

export default Policies;
