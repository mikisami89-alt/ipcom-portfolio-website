'use client';
import Hero from '@/components/sections/hero';
import HomeContent from '@/components/sections/home-content';

export default function Home() {
  return (
    <main className="w-full overflow-hidden">
      <Hero />
      <HomeContent />
    </main>
  );
}
