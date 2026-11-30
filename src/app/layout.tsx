import type { Metadata } from 'next';
import Header from '@/components/sites/cuu-van-long/Header';
import Footer from '@/components/sites/cuu-van-long/Footer';
import './globals.css';
export const metadata: Metadata = { title: {default:'Cửu Vân Long - Xứng tầm vị thế Buffet Premium',template:'%s | Cửu Vân Long'}, description:'Buffet Premium với thực đơn trăm món Á – Âu.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="vi" suppressHydrationWarning><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap"/></head><body suppressHydrationWarning><Header/><main>{children}</main><Footer/></body></html> }
