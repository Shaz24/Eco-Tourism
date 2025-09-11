import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import DestinationGrid from "@/components/DestinationGrid";
import TribalMarketplace from "@/components/TribalMarketplace";
import ChatBot from "@/components/ChatBot";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <DestinationGrid />
        <TribalMarketplace />
      </main>
      <ChatBot />
    </div>
  );
};

export default Index;
