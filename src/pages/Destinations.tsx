import Header from "@/components/Header";
import DestinationGrid from "@/components/DestinationGrid";
import DestinationsMap from "@/components/DestinationsMap";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Star, Clock, Users } from "lucide-react";

const Destinations = () => {
  const featuredDestinations = [
    {
      id: 1,
      name: "Netarhat",
      description: "The Queen of Chotanagpur, famous for its sunrise and sunset views",
      image: "/src/assets/netarhat-hero.jpg",
      rating: 4.8,
      reviews: 324,
      duration: "2-3 days",
      bestTime: "Oct-Mar",
      highlights: ["Sunrise Point", "Sunset Point", "Pine Forests", "Cool Climate"]
    },
    {
      id: 2,
      name: "Betla National Park",
      description: "Wildlife sanctuary with tigers, elephants and diverse flora",
      image: "/src/assets/betla-hero.jpg", 
      rating: 4.6,
      reviews: 256,
      duration: "2-3 days",
      bestTime: "Nov-May",
      highlights: ["Tiger Safari", "Elephant Rides", "Bird Watching", "Nature Trails"]
    },
    {
      id: 3,
      name: "Hundru Falls",
      description: "Spectacular waterfall dropping from 98 meters height",
      image: "/src/assets/hundru-hero.jpg",
      rating: 4.7,
      reviews: 189,
      duration: "1 day",
      bestTime: "Jul-Dec",
      highlights: ["Waterfall Views", "Trekking", "Photography", "Natural Pools"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-hero bg-clip-text text-transparent">
            Discover Jharkhand
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore the untouched beauty of Jharkhand - from pristine waterfalls and dense forests 
            to vibrant tribal culture and ancient heritage sites.
          </p>
        </div>

        {/* Featured Destinations */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Featured Destinations</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredDestinations.map((destination) => (
              <Card key={destination.id} className="overflow-hidden hover:shadow-hero transition-all duration-300 hover:scale-105">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={destination.image} 
                    alt={destination.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-background/90 text-foreground">
                      {destination.bestTime}
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl">{destination.name}</CardTitle>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-sunset-gold text-sunset-gold" />
                      <span className="text-sm font-medium">{destination.rating}</span>
                    </div>
                  </div>
                  <p className="text-muted-foreground">{destination.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{destination.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{destination.reviews} reviews</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Highlights:</p>
                      <div className="flex flex-wrap gap-2">
                        {destination.highlights.map((highlight, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {highlight}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Interactive Map */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Explore on Map</h2>
          <DestinationsMap />
        </section>

        {/* All Destinations Grid */}
        <DestinationGrid />
      </main>
    </div>
  );
};

export default Destinations;