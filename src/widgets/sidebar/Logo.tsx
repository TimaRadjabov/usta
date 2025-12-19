/**
 * Компонент логотипа
 */

import Link from 'next/link';
import Image from 'next/image';

interface LogoProps {
  href?: string;
  className?: string;
  width?: number;
  height?: number;
}

export const Logo = ({ 
  href = '/',
  width = 60,
  height = 60,
  className = ''
}: LogoProps) => {
  return (
    <Link href={href} className={className}>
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
