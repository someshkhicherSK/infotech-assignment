import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import WhyCompliance from "@/components/WhyCompliance";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero/>
        <WhyCompliance/>
      </main>
    </>
  );
}
