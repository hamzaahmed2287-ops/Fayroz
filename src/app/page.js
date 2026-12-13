import AmbientBackground from "@/components/animations/AmbientBackground";
import PageTransition from "@/components/layout/PageTransition";
import HeroSection from "@/components/landing/HeroSection";

export default function HomePage() {
  return (
    <main className="relative min-h-[100dvh] w-full overflow-hidden bg-ivory">
      <AmbientBackground />
      <PageTransition>
        <HeroSection />
      </PageTransition>
    </main>
  );
}