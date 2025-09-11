import Header from "@/components/Header";
import TribalMarketplace from "@/components/TribalMarketplace";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Heart, ShoppingCart, Award, Users, TrendingUp } from "lucide-react";

const Marketplace = () => {
  const marketplaceStats = [
    {
      icon: Users,
      title: "500+ Artisans",
      description: "Supporting local tribal communities"
    },
    {
      icon: Award,
      title: "Authentic Products",
      description: "Verified traditional handicrafts"
    },
    {
      icon: TrendingUp,
      title: "Fair Trade",
      description: "Direct support to creators"
    }
  ];

  const featuredCategories = [
    {
      name: "Santhali Textiles",
      description: "Traditional handwoven fabrics with intricate patterns",
      image: "/src/assets/tribal-crafts.jpg",
      products: 89,
      avgPrice: "₹800-2500"
    },
    {
      name: "Ho Metal Crafts",
      description: "Skillfully crafted metal items and jewelry",
      image: "/placeholder.svg",
      products: 67,
      avgPrice: "₹300-1800"
    },
    {
      name: "Mundari Pottery",
      description: "Traditional clay pots and decorative items",
      image: "/placeholder.svg", 
      products: 45,
      avgPrice: "₹150-800"
    },
    {
      name: "Oraon Woodwork",
      description: "Hand-carved wooden sculptures and furniture",
      image: "/placeholder.svg",
      products: 73,
      avgPrice: "₹500-3000"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-sunset bg-clip-text text-transparent">
            Tribal Marketplace
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Discover authentic tribal handicrafts directly from skilled artisans. 
            Every purchase supports local communities and preserves traditional craftsmanship.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {marketplaceStats.map((stat, index) => (
            <Card key={index} className="text-center hover:shadow-soft transition-all duration-300">
              <CardContent className="pt-6">
                <div className="flex justify-center mb-4">
                  <div className="bg-gradient-cultural p-3 rounded-full">
                    <stat.icon className="w-6 h-6 text-cultural-foreground" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">{stat.title}</h3>
                <p className="text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Featured Categories */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Featured Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCategories.map((category, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-cultural transition-all duration-300 hover:scale-105 cursor-pointer">
                <div className="relative h-40 overflow-hidden">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-background/90 text-foreground">
                      {category.products} items
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">{category.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-sm font-medium text-primary">{category.avgPrice}</span>
                    <Button variant="outline" size="sm">
                      Browse
                    </Button>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        {/* Main Marketplace */}
        <TribalMarketplace />

        {/* Support Section */}
        <section className="bg-gradient-cultural rounded-lg p-8 text-center text-cultural-foreground mt-16">
          <h2 className="text-3xl font-bold mb-4">Support Traditional Artisans</h2>
          <p className="text-lg mb-6 opacity-90">
            Every purchase directly benefits tribal families and helps preserve centuries-old craftsmanship traditions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg">
              Become a Seller
            </Button>
            <Button variant="outline" size="lg" className="text-cultural-foreground border-cultural-foreground hover:bg-cultural-foreground hover:text-cultural">
              Learn About Fair Trade
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Marketplace;