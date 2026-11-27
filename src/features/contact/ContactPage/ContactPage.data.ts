import { House, Mail, Phone } from 'lucide-react';

export const CONTACT_INFO = [
  { id: 1, label: 'Cuartel secreto:', text: 'Cancún, Quintana Roo, México', icon: House },
  { id: 2, label: 'Correo electrónico:', text: 'hola@trejocode.com', url: 'mailto:hola@trejocode.com', icon: Mail },
  { id: 3, label: 'Teléfono:', text: '+52 (998) 300 0000', url: 'tel:+529983000000', icon: Phone },
] as const;
