import { useState } from "react";
import { ShoppingCart, Heart, Star, Eye, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import tribalCrafts from "@/assets/tribal-crafts.jpg";

const TribalMarketplace = () => {
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [showAllProducts, setShowAllProducts] = useState(false);

  const categories = [
    { id: "all", name: "All Items", count: 15 },
    { id: "textiles", name: "Textiles", count: 4 },
    { id: "pottery", name: "Pottery", count: 3 },
    { id: "jewelry", name: "Jewelry", count: 4 },
    { id: "woodcraft", name: "Wood Craft", count: 4 },
  ];

  const products = [
    {
      id: 1,
      name: "Traditional Jharkhand Saree",
      category: "textiles",
      price: 2500,
      originalPrice: 3000,
      rating: 4.8,
      reviews: 24,
      artisan: "Sita Devi",
      village: "Dumka",
      description: "Handwoven traditional saree with tribal motifs",
      image: tribalCrafts,
      inStock: true,
      featured: true,
    },
    {
      id: 2,
      name: "Tribal Clay Pottery Set",
      category: "pottery",
      price: 800,
      originalPrice: 1000,
      rating: 4.6,
      reviews: 18,
      artisan: "Ram Kumar",
      village: "Khunti",
      description: "Authentic tribal pottery with traditional designs",
      image: tribalCrafts,
      inStock: true,
      featured: false,
    },
    {
      id: 3,
      name: "Silver Tribal Necklace",
      category: "jewelry",
      price: 1500,
      originalPrice: 1800,
      rating: 4.9,
      reviews: 31,
      artisan: "Maya Kumari",
      village: "Ranchi",
      description: "Handcrafted silver necklace with traditional patterns",
      image: tribalCrafts,
      inStock: true,
      featured: true,
    },
    {
      id: 4,
      name: "Wooden Tribal Mask",
      category: "woodcraft",
      price: 1200,
      originalPrice: 1500,
      rating: 4.7,
      reviews: 15,
      artisan: "Birsa Munda",
      village: "Gumla",
      description: "Traditional wooden mask used in tribal ceremonies",
      image: tribalCrafts,
      inStock: false,
      featured: false,
    },
    {
      id: 5,
      name: "Handwoven Tribal Shawl",
      category: "textiles",
      price: 1800,
      originalPrice: 2200,
      rating: 4.7,
      reviews: 22,
      artisan: "Laxmi Devi",
      village: "Latehar",
      description: "Warm handwoven shawl with intricate tribal patterns",
      image: tribalCrafts,
      inStock: true,
      featured: true,
    },
    {
      id: 6,
      name: "Brass Tribal Anklets",
      category: "jewelry",
      price: 650,
      originalPrice: 800,
      rating: 4.5,
      reviews: 28,
      artisan: "Kamla Devi",
      village: "Simdega",
      description: "Traditional brass anklets with tribal engravings",
      image: tribalCrafts,
      inStock: true,
      featured: false,
    },
    {
      id: 7,
      name: "Tribal Bamboo Basket Set",
      category: "woodcraft",
      price: 450,
      originalPrice: 600,
      rating: 4.4,
      reviews: 19,
      artisan: "Suresh Oraon",
      village: "Garhwa",
      description: "Eco-friendly bamboo baskets for daily use",
      image: tribalCrafts,
      inStock: true,
      featured: false,
    },
    {
      id: 8,
      name: "Hand-painted Clay Vase",
      category: "pottery",
      price: 950,
      originalPrice: 1200,
      rating: 4.6,
      reviews: 16,
      artisan: "Meera Kumari",
      village: "Hazaribagh",
      description: "Beautiful clay vase with hand-painted tribal art",
      image: tribalCrafts,
      inStock: true,
      featured: false,
    },
    {
      id: 9,
      name: "Traditional Dhoti Set",
      category: "textiles",
      price: 1200,
      originalPrice: 1500,
      rating: 4.3,
      reviews: 13,
      artisan: "Raman Das",
      village: "Deoghar",
      description: "Handwoven cotton dhoti with traditional border",
      image: tribalCrafts,
      inStock: true,
      featured: false,
    },
    {
      id: 10,
      name: "Tribal Silver Earrings",
      category: "jewelry",
      price: 850,
      originalPrice: 1000,
      rating: 4.8,
      reviews: 34,
      artisan: "Geeta Devi",
      village: "Pakur",
      description: "Elegant silver earrings with tribal motifs",
      image: tribalCrafts,
      inStock: true,
      featured: true,
    },
    {
      id: 11,
      name: "Wooden Tribal Sculpture",
      category: "woodcraft",
      price: 2200,
      originalPrice: 2800,
      rating: 4.9,
      reviews: 12,
      artisan: "Ashok Mahato",
      village: "Bokaro",
      description: "Intricately carved wooden sculpture depicting tribal life",
      image: tribalCrafts,
      inStock: true,
      featured: true,
    },
    {
      id: 12,
      name: "Terracotta Tea Set",
      category: "pottery",
      price: 680,
      originalPrice: 850,
      rating: 4.5,
      reviews: 25,
      artisan: "Sunita Devi",
      village: "Giridih",
      description: "Complete terracotta tea set with tribal designs",
      image: tribalCrafts,
      inStock: true,
      featured: false,
    },
    {
      id: 13,
      name: "Tribal Beaded Bracelet",
      category: "jewelry",
      price: 350,
      originalPrice: 450,
      rating: 4.4,
      reviews: 41,
      artisan: "Rekha Kumari",
      village: "Chatra",
      description: "Colorful beaded bracelet with traditional patterns",
      image: tribalCrafts,
      inStock: true,
      featured: false,
    },
    {
      id: 14,
      name: "Handloom Table Runner",
      category: "textiles",
      price: 750,
      originalPrice: 950,
      rating: 4.6,
      reviews: 18,
      artisan: "Pushpa Devi",
      village: "Koderma",
      description: "Beautiful handloom table runner with tribal prints",
      image: tribalCrafts,
      inStock: true,
      featured: false,
    },
    {
      id: 15,
      name: "Carved Wooden Bowl Set",
      category: "woodcraft",
      price: 850,
      originalPrice: 1100,
      rating: 4.7,
      reviews: 21,
      artisan: "Dilip Kumar",
      village: "Saraikela",
      description: "Set of carved wooden bowls for serving",
      image: tribalCrafts,
      inStock: true,
      featured: false,
    }
  ];

  const addToCart = (productId) => {
    setCart([...cart, productId]);
  };

  const toggleFavorite = (productId) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Tribal{" "}
            <span className="bg-gradient-cultural bg-clip-text text-transparent">
              Marketplace
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Support local artisans and take home authentic tribal handicrafts that represent centuries of cultural heritage
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant="outline"
              className="hover:bg-cultural hover:text-cultural-foreground transition-all duration-300"
            >
              <Filter className="mr-2 h-4 w-4" />
              {category.name} ({category.count})
            </Button>
          ))}
        </div>

        {/* Featured Banner */}
        <div className="bg-gradient-cultural rounded-2xl p-8 mb-12 text-cultural-foreground">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">Authentic Tribal Crafts</h3>
              <p className="text-lg mb-6 opacity-90">
                Every purchase directly supports tribal communities and helps preserve traditional craftsmanship. 
                All items come with authenticity certificates and artisan stories.
              </p>
              <div className="flex gap-4">
                <Button variant="secondary" size="lg">
                  Learn More
                </Button>
                <Button variant="outline" size="lg" className="border-cultural-foreground text-cultural-foreground hover:bg-cultural-foreground hover:text-cultural">
                  Artisan Stories
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src={tribalCrafts} 
                alt="Tribal Crafts" 
                className="rounded-xl shadow-cultural w-full h-64 object-cover"
              />
              <Badge className="absolute top-4 left-4 bg-sunset-gold text-foreground">
                Direct from Artisans
              </Badge>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.slice(0, showAllProducts ? products.length : 8).map((product, index) => (
            <Card 
              key={product.id}
              className="group hover:shadow-cultural transition-all duration-500 overflow-hidden bg-card border-0 hover:scale-105 animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Product Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="h-48 w-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Overlay buttons */}
                <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button
                    size="icon"
                    variant="secondary"
                    className="h-8 w-8 bg-white/90 hover:bg-white"
                    onClick={() => toggleFavorite(product.id)}
                  >
                    <Heart 
                      className={`h-4 w-4 ${favorites.includes(product.id) ? 'fill-red-500 text-red-500' : ''}`} 
                    />
                  </Button>
                  <Button
                    size="icon"
                    variant="secondary"
                    className="h-8 w-8 bg-white/90 hover:bg-white"
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {product.featured && (
                    <Badge className="bg-cultural text-cultural-foreground">
                      Featured
                    </Badge>
                  )}
                  {!product.inStock && (
                    <Badge variant="destructive">
                      Out of Stock
                    </Badge>
                  )}
                  {product.originalPrice > product.price && (
                    <Badge className="bg-sunset-gold text-foreground">
                      Sale
                    </Badge>
                  )}
                </div>
              </div>

              <CardContent className="p-4">
                {/* Rating */}
                <div className="flex items-center gap-1 mb-2">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{product.rating}</span>
                  <span className="text-xs text-muted-foreground">({product.reviews})</span>
                </div>

                {/* Product Name */}
                <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>

                {/* Artisan Info */}
                <div className="text-xs text-muted-foreground mb-3">
                  By {product.artisan} • {product.village}
                </div>

                {/* Price */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-lg font-bold text-primary">₹{product.price}</span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-muted-foreground line-through">
                      ₹{product.originalPrice}
                    </span>
                  )}
                </div>

                {/* Add to Cart Button */}
                <Button 
                  size="sm" 
                  variant="hero" 
                  className="w-full"
                  disabled={!product.inStock}
                  onClick={() => addToCart(product.id)}
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Cart Summary */}
        {cart.length > 0 && (
          <div className="fixed bottom-6 right-6 z-50">
            <Button 
              variant="cultural" 
              size="lg" 
              className="shadow-cultural animate-bounce"
              onClick={() => window.location.href = '/cart'}
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              Cart ({cart.length})
            </Button>
          </div>
        )}

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg" 
            className="hover:bg-cultural hover:text-cultural-foreground transition-all duration-300"
            onClick={() => setShowAllProducts(!showAllProducts)}
          >
            {showAllProducts ? 'Show Less Products' : 'View All Products'}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TribalMarketplace;