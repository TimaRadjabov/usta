import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  // Список всех поддерживаемых языков
  locales: ['ru', 'uz'],
  // Язык по умолчанию
  defaultLocale: 'ru',
  // Автоматический редирект на /ru, если префикс не указан
  localePrefix: 'always'
});

export const config = {
  // Matcher для next-intl middleware
  // Исключаем статические файлы, API routes и Next.js внутренние файлы
  matcher: [
    // Включаем все пути, кроме:
    // - api routes
    // - _next (Next.js internals)
    // - _vercel (Vercel internals)
    // - статические файлы (с расширениями)
    '/((?!api|_next|_vercel|.*\\..*).*)'
  ]
};

