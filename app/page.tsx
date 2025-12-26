import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <Hero />
      <Reveal>
        <section className="px-8 py-20 text-center">
          <h2 className="text-3xl font-bold mb-4">Why NextShift?</h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            We transform your vision into reality with modern strategies, creative design,
            and impactful content.
          </p>
        </section>
      </Reveal>
    </>
  );
}
