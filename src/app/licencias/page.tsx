import Licenses from 'features/legal/Licenses';
import { buildMetadata } from 'config/metadata';

export const metadata = buildMetadata({
  path: '/licencias',
  title: 'Licencias de código abierto',
  description:
    'Licencias de código abierto y agradecimientos: la multimedia y las librerías que utiliza el sitio web de Trejocode.',
});

export default Licenses;
