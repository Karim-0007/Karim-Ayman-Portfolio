import dynamic from "next/dynamic";
import { Hero } from "@/components/main/hero-optimized";
import { Footer } from "@/components/main/footer";

const Skills = dynamic(() => import("@/components/main/skills").then((m) => m.Skills));
const Experience = dynamic(() => import("@/components/main/experience").then((m) => m.Experience));
const Projects = dynamic(() => import("@/components/main/projects").then((m) => m.Projects));
const Credentials = dynamic(() => import("@/components/main/credentials").then((m) => m.Credentials));
const Certificates = dynamic(() => import("@/components/main/certificates").then((m) => m.Certificates));

export default function Home() {
  return (
    <main className="h-full w-full">
      <Hero />
      <div className="flex flex-col gap-10 max-w-6xl mx-auto">
        <Skills />
        <Experience />
        <Projects />
        <Credentials />
        <Certificates />
      </div>
      <Footer />
    </main>
  );
}
