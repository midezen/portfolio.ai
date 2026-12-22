import type { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingAssistant } from '../ai/FloatingAssistant';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] dark:bg-[#0A0A0B] text-zinc-900 dark:text-[#F4F4F5]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingAssistant />
    </div>
  );
}
