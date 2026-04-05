import { NavBar } from "@/components/NavBar";
import { HeroSection } from "@/components/HeroSection";
import { GallerySection } from "@/components/GallerySection";
import { TimelineSection } from "@/components/TimelineSection";
import { MessagesSection } from "@/components/MessagesSection";
import { VideoSection } from "@/components/VideoSection";
import { ClosingSection } from "@/components/ClosingSection";

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <NavBar />
      <main>
        <HeroSection />
        <GallerySection />
        <TimelineSection />
        <MessagesSection />
        <VideoSection />
        <ClosingSection />
      </main>
    </div>
  );
}

export default App;
