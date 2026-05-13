import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Cursor from "@/components/Cursor";
import ProjectsHero from "@/components/ProjectsHero";
import ProjectsGallery from "@/components/ProjectsGallery";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Projects — Indimonk Studio",
  description:
    "A curated selection of interior photography across rooms, restaurants, and drawing rooms.",
};

export default function ProjectsPage() {
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <ProjectsHero />
        <ProjectsGallery />
      </main>
      <Footer />
    </>
  );
}
