import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin(
  './src/i18n/request.ts'
);

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Turbopack может требовать явного указания транпиляции для локальных библиотек
  transpilePackages: ['next-intl'],
};

export default withNextIntl(nextConfig);