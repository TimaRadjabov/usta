/**
 * Компонент логотипа
 */
'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useLocale } from 'next-intl';
import { ROUTES, withLocale } from '@shared/constants';

interface LogoProps {
  href?: string;
  className?: string;
  width?: number;
  height?: number;
}

export const Logo = ({ 
  width = 60,
  height = 60,
  className = ''
}: LogoProps) => {

  const locale = useLocale();
  return (
    <Link href={withLocale(ROUTES.HOME, locale)}  className={className}>
      <Image
        src="/logo.png"
        alt="Usta.uz"
        width={width}
        height={height}
        priority
        className="object-contain"
      />
    </Link>
  );
};
