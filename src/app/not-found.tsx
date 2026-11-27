import type { Metadata } from 'next';
import Link from 'next/link';
import { buttonVariants } from '@heroui/react';

export const metadata: Metadata = {
  title: 'Página no encontrada',
};

export default function NotFound() {
  return (
    <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-8 py-16 text-center">
      <h1 className="text-display-1 font-bold text-accent">404</h1>
      <p className="text-body-lg font-medium text-foreground">Lo sentimos, la página que buscas no existe</p>
      <Link href="/" className={buttonVariants({ size: 'lg' })}>
        Regresar a Inicio
      </Link>
    </div>
  );
}
