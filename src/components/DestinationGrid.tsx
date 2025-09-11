import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Star, Clock, Filter, Search, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const DestinationGrid = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [isExpanded, setIsExpanded] = useState(true);

  const categories = [
    { id: "all", name: "All", count: 18 },
    { id: "waterfalls", name: "Waterfalls", count: 6 },
    { id: "wildlife", name: "Wildlife", count: 4 },
    { id: "hills", name: "Hill Stations", count: 4 },
    { id: "temples", name: "Temples", count: 4 },
  ];

  const destinations = [
    {
      id: 1,
      name: "Hundru Falls",
      location: "Ranchi",
      category: "waterfalls",
      rating: 4.8,
      duration: "Half Day",
      image: "/api/placeholder/400/300",
      description: "Magnificent 98-meter waterfall on Subarnarekha River, perfect for photography and nature walks",
      price: "₹50",
      featured: true,
    },
    {
      id: 2,
      name: "Betla National Park",
      location: "Palamau",
      category: "wildlife",
      rating: 4.6,
      duration: "Full Day",
      image: "/api/placeholder/400/300",
      description: "Part of Palamau Tiger Reserve with tigers, elephants, leopards and 180+ bird species",
      price: "₹300",
      featured: true,
    },
    {
      id: 3,
      name: "Netarhat Hill Station",
      location: "Latehar",
      category: "hills",
      rating: 4.9,
      duration: "2 Days",
      image: "/api/placeholder/400/300",
      description: "Queen of Chotanagpur plateau, famous for spectacular sunrise and sunset views at 3,700 feet",
      price: "₹1200",
      featured: true,
    },
    {
      id: 4,
      name: "Dassam Falls",
      location: "Taimara",
      category: "waterfalls",
      rating: 4.5,
      duration: "Half Day",
      image: "/api/placeholder/400/300",
      description: "Beautiful cascade falling 144 feet from Kanchi River, ideal for picnics and photography",
      price: "₹30",
      featured: false,
    },
    {
      id: 5,
      name: "Baidyanath Temple",
      location: "Deoghar",
      category: "temples",
      rating: 4.9,
      duration: "Full Day",
      image: "/api/placeholder/400/300",
      description: "One of 12 Jyotirlingas, major pilgrimage site attracting millions during Shravan Mela",
      price: "₹0",
      featured: true,
    },
    {
      id: 6,
      name: "Parasnath Hills",
      location: "Giridih",
      category: "hills",
      rating: 4.4,
      duration: "Full Day",
      image: "/api/placeholder/400/300",
      description: "Highest peak in Jharkhand at 4,479 feet, sacred Jain pilgrimage site with 20 temples",
      price: "₹100",
      featured: false,
    },
    {
      id: 7,
      name: "Jonha Falls",
      location: "Ranchi",
      category: "waterfalls",
      rating: 4.6,
      duration: "Half Day",
      image: "/api/placeholder/400/300",
      description: "45-meter waterfall where Ganga and Raru rivers merge, surrounded by dense forests",
      price: "₹40",
      featured: false,
    },
    {
      id: 8,
      name: "Hazaribagh Wildlife Sanctuary",
      location: "Hazaribagh",
      category: "wildlife",
      rating: 4.3,
      duration: "Full Day",
      image: "/api/placeholder/400/300",
      description: "186 sq km sanctuary with leopards, sambars, nilgai and rich birdlife in deciduous forests",
      price: "₹200",
      featured: false,
    },
    {
      id: 9,
      name: "Rajrappa Temple",
      location: "Ramgarh",
      category: "temples",
      rating: 4.5,
      duration: "Half Day",
      image: "/api/placeholder/400/300",
      description: "Ancient temple dedicated to Goddess Chinnamasta at confluence of Damodar and Bhera rivers",
      price: "₹0",
      featured: false,
    },
    {
      id: 10,
      name: "Tagore Hill",
      location: "Ranchi",
      category: "hills",
      rating: 4.2,
      duration: "3 Hours",
      image: "/api/placeholder/400/300",
      description: "300-foot high hilltop where Rabindranath Tagore stayed, offers panoramic views of Ranchi",
      price: "₹20",
      featured: false,
    },
    {
      id: 11,
      name: "Birsa Zoological Park",
      location: "Ranchi",
      category: "wildlife",
      rating: 4.1,
      duration: "Half Day",
      image: "/api/placeholder/400/300",
      description: "104-hectare zoo and botanical garden with tigers, lions, elephants and diverse flora",
      price: "₹50",
      featured: false,
    },
    {
      id: 12,
      name: "Khandoli Park",
      location: "Giridih",
      category: "hills",
      rating: 4.0,
      duration: "3 Hours",
      image: "/api/placeholder/400/300",
      description: "Scenic hilltop park with artificial lake, boating facilities and beautiful valley views",
      price: "₹25",
      featured: false,
    },
    {
      id: 13,
      name: "Usri Falls",
      location: "Giridih",
      category: "waterfalls",
      rating: 4.3,
      duration: "Half Day",
      image: "/api/placeholder/400/300",
      description: "Three-tiered waterfall dropping 40 meters, excellent for trekking and nature photography",
      price: "₹35",
      featured: false,
    },
    {
      id: 14,
      name: "Jawaharlal Nehru Biological Park",
      location: "Bokaro",
      category: "wildlife",
      rating: 4.2,
      duration: "Half Day",
      image: "/api/placeholder/400/300",
      description: "200-hectare park with safari, aquarium, butterfly garden and 40+ animal species",
      price: "₹60",
      featured: false,
    },
    {
      id: 15,
      name: "Sun Temple Bundu",
      location: "Ranchi",
      category: "temples",
      rating: 4.4,
      duration: "2 Hours",
      image: "/api/placeholder/400/300",
      description: "18th-century Sun temple with intricate carvings, built by King Ananta Deva of Pala dynasty",
      price: "₹0",
      featured: false,
    },
    {
      id: 16,
      name: "Hirni Falls",
      location: "Ranchi",
      category: "waterfalls",
      rating: 4.1,
      duration: "Half Day",
      image: "/api/placeholder/400/300",
      description: "37-meter waterfall on Ramgarh-Purulia road, ideal for picnics and monsoon visits",
      price: "₹25",
      featured: false,
    },
    {
      id: 17,
      name: "Jagannath Temple Ranchi",
      location: "Ranchi",
      category: "temples",
      rating: 4.6,
      duration: "2 Hours",
      image: "/api/placeholder/400/300",
      description: "Famous temple dedicated to Lord Jagannath, replica of Puri temple with annual Rath Yatra",
      price: "₹0",
      featured: false,
    },
    {
      id: 18,
      name: "Panchghagh Falls",
      location: "Khunti",
      category: "waterfalls",
      rating: 4.4,
      duration: "Half Day",
      image: "/api/placeholder/400/300",
      description: "Five streams converging to form spectacular falls, surrounded by dense Saranda forests",
      price: "₹40",
      featured: false,
    },
  ];

  const filteredDestinations = destinations.filter((destination) => {
    const matchesCategory = selectedCategory === "all" || destination.category === selectedCategory;
    const matchesSearch = destination.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         destination.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Toggle Button */}
        <div className="flex justify-center mb-6">
          <Button
            onClick={() => setIsExpanded(!isExpanded)}
            variant="outline"
            className="hover-scale"
          >
            {isExpanded ? (
              <>
                <ChevronUp className="w-4 h-4 mr-2" />
                Collapse Destinations
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4 mr-2" />
                Show Destinations
              </>
            )}
          </Button>
        </div>

        {/* Collapsible Content */}
        <div className={`transition-all duration-500 ease-in-out ${
          isExpanded 
            ? 'animate-accordion-down opacity-100' 
            : 'animate-accordion-up opacity-0 pointer-events-none'
        }`}>
          {isExpanded && (
            <>
              {/* Header */}
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-foreground mb-4">
                  Explore Amazing{" "}
                  <span className="bg-gradient-cultural bg-clip-text text-transparent">
                    Destinations
                  </span>
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Discover the natural beauty and cultural heritage of Jharkhand through our curated collection of destinations
                </p>
              </div>

              {/* Search and Filter */}
              <div className="flex flex-col lg:flex-row gap-6 mb-8">
                {/* Search */}
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                  <Input
                    placeholder="Search destinations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 h-12"
                  />
                </div>

                {/* Categories */}
                <div className="flex flex-wrap gap-3">
                  {categories.map((category) => (
                    <Button
                      key={category.id}
                      variant={selectedCategory === category.id ? "default" : "outline"}
                      onClick={() => setSelectedCategory(category.id)}
                      className="h-12"
                    >
                      <Filter className="mr-2 h-4 w-4" />
                      {category.name} ({category.count})
                    </Button>
                  ))}
                </div>
              </div>

              {/* Destination Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredDestinations.map((destination, index) => (
                  <Card 
                    key={destination.id} 
                    className="group hover:shadow-hero transition-all duration-500 overflow-hidden border-0 bg-card/50 backdrop-blur-sm hover:scale-105"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {/* Image */}
                    <div className="relative overflow-hidden">
                      <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                        <div className="text-6xl opacity-20">🏞️</div>
                      </div>
                      
                      {/* Overlay badges */}
                      <div className="absolute top-4 left-4 flex gap-2">
                        {destination.featured && (
                          <Badge className="bg-cultural text-cultural-foreground">
                            Featured
                          </Badge>
                        )}
                        <Badge variant="secondary">
                          {destination.category}
                        </Badge>
                      </div>

                      <div className="absolute top-4 right-4">
                        <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs font-medium">{destination.rating}</span>
                        </div>
                      </div>
                    </div>

                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                            {destination.name}
                          </h3>
                          <div className="flex items-center gap-1 text-muted-foreground text-sm">
                            <MapPin className="h-3 w-3" />
                            {destination.location}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-lg text-primary">{destination.price}</div>
                          <div className="text-xs text-muted-foreground">per person</div>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="pt-0">
                      <p className="text-muted-foreground text-sm mb-4">
                        {destination.description}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {destination.duration}
                        </div>
                        
                        <Button 
                          size="sm" 
                          variant="hero" 
                          className="group-hover:shadow-cultural"
                          onClick={() => navigate(`/booking?destination=${encodeURIComponent(destination.name)}`)}
                        >
                          Book Now
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}
        </div>

      </div>
    </section>
  );
};

export default DestinationGrid;