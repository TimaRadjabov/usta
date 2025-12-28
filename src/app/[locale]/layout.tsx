import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Geist, Geist_Mono } from "next/font/google";
import { Sidebar } from "@widgets/sidebar";
import AuthInitializer from '@/features/auth/InitAuthClient';
import type { Metadata } from 'next';
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Убери дублирование metadata, если используешь generateMetadata
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === 'ru' ? "Usta.uz - Платформа мастеров" : "Usta.uz - Ustalar platformasi",
    icons: { icon: '/favicon.ico' },
  };
}

export default async function RootLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>; 
}>) {
  const { locale } = await params; // Next.js 15 требует await

  if (!['ru', 'uz'].includes(locale)) {
    notFound();
  }

  // ИСПРАВЛЕНИЕ: Вызываем без аргументов
  const messages = await getMessages(); 

  return (
    <html lang={locale} suppressHydrationWarning>
       {/* suppressHydrationWarning спасет от краха из-за переводчика */}
       <body suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50`}>
        <NextIntlClientProvider messages={messages} locale={locale}>
          <div className="flex min-h-screen">
             <AuthInitializer />
             <Sidebar />
             <main className="flex-1 w-full">
               <div className="min-h-screen">
                 {children}
               </div>
             </main>
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}


// 
// 
// import "./globals.css";



// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata: Metadata = {
//   title: "Usta.uz - Платформа мастеров",
//   description: "Найдите проверенного специалиста для любых услуг",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="ru">
//       <body
//         className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50`}
//       >
//         <div className="flex">
//           {/* Sidebar */}
//           <Sidebar />
          
//           {/* Main content */}
//           <main className="flex-1" style={{ marginLeft: 'var(--sidebar-width)' }}>
//             <div className="min-h-screen">
//               {children}
//             </div>
//           </main>
//         </div>
//       </body>
     
//     </html>
//   );
// }



// export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }>; }) {
//   const { locale } = await params;
//   return (
//     <html lang={locale}>
//       <body>{children}</body>
//     </html>
//   );
// }