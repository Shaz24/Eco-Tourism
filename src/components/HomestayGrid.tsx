import { useState } from "react";
import { MapPin, Star, Users, Filter, Search, Leaf, Home, Tractor } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { homestays, homestayCategories, type Homestay } from "@/data/homestays";

const HomestayGrid = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const filteredHomestays = homestays.filter((homestay) => {
    const matchesCategory = selectedCategory === "all" || homestay.type === selectedCategory;
    const matchesSearch = homestay.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         homestay.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         homestay.host.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "tribal": return "🏘️";
      case "eco": return <Leaf className="h-4 w-4" />;
      case "farm": return <Tractor className="h-4 w-4" />;
      default: return <Home className="h-4 w-4" />;
    }
  };

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Authentic{" "}
            <span className="bg-gradient-cultural bg-clip-text text-transparent">
              Homestays
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience genuine Jharkhand culture through community-based tourism with local families and tribal communities
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col lg:flex-row gap-6 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input
              placeholder="Search homestays..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-12"
            />
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-3">
            {homestayCategories.map((category) => (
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

        {/* Homestay Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredHomestays.map((homestay, index) => (
            <Card 
              key={homestay.id} 
              className="group hover:shadow-hero transition-all duration-500 overflow-hidden border-0 bg-card/50 backdrop-blur-sm hover:scale-105"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-cultural/20 to-sunset/20 flex items-center justify-center">
                  <div className="text-6xl opacity-20">
                    {typeof getCategoryIcon(homestay.type) === 'string' ? getCategoryIcon(homestay.type) : '🏠'}
                  </div>
                </div>
                
                {/* Overlay badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  {homestay.featured && (
                    <Badge className="bg-cultural text-cultural-foreground">
                      Featured
                    </Badge>
                  )}
                  <Badge variant="secondary" className="flex items-center gap-1">
                    {getCategoryIcon(homestay.type)}
                    <span className="capitalize">{homestay.type}</span>
                  </Badge>
                </div>

                <div className="absolute top-4 right-4">
                  <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs font-medium">{homestay.rating}</span>
                  </div>
                </div>
              </div>

              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                      {homestay.name}
                    </h3>
                    <div className="flex items-center gap-1 text-muted-foreground text-sm mb-1">
                      <MapPin className="h-3 w-3" />
                      {homestay.location}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Host: {homestay.host}
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <p className="text-muted-foreground text-sm mb-3">
                  {homestay.description}
                </p>
                
                <div className="mb-4">
                  <div className="text-sm font-medium mb-2">Experience:</div>
                  <p className="text-xs text-muted-foreground italic">
                    {homestay.experience}
                  </p>
                </div>

                <div className="mb-4">
                  <div className="text-sm font-medium mb-2">Amenities:</div>
                  <div className="flex flex-wrap gap-1">
                    {homestay.amenities.slice(0, 3).map((amenity, i) => (
                      <Badge key={i} variant="outline" className="text-xs">
                        {amenity}
                      </Badge>
                    ))}
                    {homestay.amenities.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{homestay.amenities.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Users className="h-3 w-3" />
                    {homestay.capacity}
                  </div>
                  
                  <Button 
                    size="sm" 
                    variant="cultural" 
                    className="group-hover:shadow-cultural"
                    onClick={() => navigate('/homestay-booking')}
                  >
                    Book Stay
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HomestayGrid;