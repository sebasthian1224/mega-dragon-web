import { ExploreSections } from "@/components/home/ExploreSections";
import { Hero } from "@/components/home/Hero";
import { Highlights } from "@/components/home/Highlights";
import { LocationMap } from "@/components/home/LocationMap";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Highlights />
      <ExploreSections />
      <LocationMap />
    </>
  );
}
