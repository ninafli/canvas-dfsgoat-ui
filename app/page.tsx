import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Platforms from "@/components/Platforms";
import Pricing from "@/components/Pricing";
import Tickets from "@/components/Tickets";

export default function Page() {
  return (
    <main className="flex flex-col gap-24">
      <Hero />
      <Features />
      <Platforms />
      <Pricing />
      <Tickets />
    </main>
  );
}
