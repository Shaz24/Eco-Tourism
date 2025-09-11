import { useState } from "react";
import { ChevronLeft, ChevronRight, Play, MapPin, Camera, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import netarhatHero from "@/assets/netarhat-hero.jpg";
import betlaHero from "@/assets/betla-hero.jpg";
import hundruHero from "@/assets/hundru-hero.jpg";

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const destinations = [
    {
      id: 1,
      name: "Netarhat Hill Station",
      description: "Watch breathtaking sunrises and sunsets from the 'Queen of Chotanagpur'",
      image: netarhatHero,
      highlights: ["Sunrise Point", "Sunset Point", "Pine Forests"],
      location: "Netarhat, Jharkhand"
    },
    {
      id: 2,
      name: "Betla National Park",
      description: "Explore diverse wildlife including elephants, tigers, and exotic birds",
      image: betlaHero,
      highlights: ["Wildlife Safari", "Elephant Spotting", "Bird Watching"],
      location: "Latehar District, Jharkhand"
    },
    {
      id: 3,
      name: "Hundru Falls",
      description: "Marvel at the spectacular 98-meter waterfall amidst lush greenery",
      image: hundruHero,
      highlights: ["Waterfall Trek", "Photography", "Rock Climbing"],
      location: "Ranchi, Jharkhand"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % destinations.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + destinations.length) % destinations.length);
  };

  const currentDestination = destinations[currentSlide];

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out"
        style={{ backgroundImage: `url(${currentDestination.image})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="text-white animate-fade-in">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="h-5 w-5 text-sunset-gold" />
                <span className="text-sunset-gold font-medium">{currentDestination.location}</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                Discover{" "}
                <span className="bg-gradient-sunset bg-clip-text text-transparent">
                  {currentDestination.name}
                </span>
              </h1>
              
              <p className="text-xl lg:text-2xl mb-8 text-gray-200 leading-relaxed">
                {currentDestination.description}
              </p>

              {/* Highlights */}
              <div className="flex flex-wrap gap-3 mb-8">
                {currentDestination.highlights.map((highlight, index) => (
                  <div key={index} className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                    {highlight}
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="hero" size="lg" className="group">
                  <Camera className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
                  Explore Now
                </Button>
                <Button variant="outline" size="lg" className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Video
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12">
                <div className="text-center">
                  <div className="text-3xl font-bold text-sunset-gold">50+</div>
                  <div className="text-sm text-gray-300">Destinations</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-sunset-gold">200+</div>
                  <div className="text-sm text-gray-300">Homestays</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-sunset-gold">10K+</div>
                  <div className="text-sm text-gray-300">Happy Travelers</div>
                </div>
              </div>
            </div>

            {/* Feature Cards */}
            <div className="lg:flex hidden flex-col gap-4 animate-fade-in">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-gradient-cultural p-2 rounded-lg">
                    <Users className="h-5 w-5 text-cultural-foreground" />
                  </div>
                  <h3 className="text-white font-semibold">Cultural Heritage</h3>
                </div>
                <p className="text-gray-200 text-sm">Experience rich tribal culture and traditions</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-gradient-forest p-2 rounded-lg">
                    <MapPin className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <h3 className="text-white font-semibold">Natural Beauty</h3>
                </div>
                <p className="text-gray-200 text-sm">Pristine forests, waterfalls, and wildlife</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
        {destinations.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? "bg-sunset-gold scale-125" 
                : "bg-white/50 hover:bg-white/75"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;