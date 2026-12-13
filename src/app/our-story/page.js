import PageTransition from "@/components/layout/PageTransition";
import AmbientBackground from "@/components/animations/AmbientBackground";
import FayrozAuthGate from "@/components/private/FayrozAuthGate";
import FayrozPrivateExperience from "@/components/private/FayrozPrivateExperience";

export const metadata = {
  title: "Our Story & Memories — FAYROZ",
  description: "Private birthday space dedicated to Fayroz.",
};

export default function OurStoryPage() {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#FFF9F5] text-[#59434B]">
      <AmbientBackground />

      <PageTransition className="relative z-10 min-h-screen w-full">
        <FayrozAuthGate>
          <FayrozPrivateExperience />
        </FayrozAuthGate>
      </PageTransition>
    </div>
  );
}