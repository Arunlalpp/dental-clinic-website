import type { Metadata } from "next";
import TeamList from "@/components/sections/TeamList";
import ClosingCTA from "@/components/ui/ClosingCTA";

export const metadata: Metadata = {
  title: "Our Doctors",
  description: "Meet the dentists and specialists at Carewell — The Dental Experts, Vengara.",
  alternates: { canonical: "/doctors" },
};

export default function DoctorsPage() {
  return (
    <>
      <div className="pt-24" />
      <TeamList />
      <ClosingCTA />
    </>
  );
}
