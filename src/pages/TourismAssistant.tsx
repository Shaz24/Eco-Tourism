import { useState } from "react";
import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  MapPin, 
  Calendar, 
  Phone, 
  Languages, 
  CreditCard, 
  Cloud, 
  Navigation, 
  Camera,
  Clock,
  AlertTriangle,
  Compass,
  Route,
  Users,
  Star,
  Mic,
  MessageSquare,
  Globe,
  Bot
} from "lucide-react";
import InteractiveMap from "@/components/InteractiveMap";
import WeatherWidget from "@/components/WeatherWidget";
import EventCalendar from "@/components/EventCalendar";
import LanguageTranslator from "@/components/LanguageTranslator";
import ItineraryPlanner from "@/components/ItineraryPlanner";
import EmergencyServices from "@/components/EmergencyServices";

const TourismAssistant = () => {
  const [activeAssistance, setActiveAssistance] = useState("overview");

  const assistanceFeatures = [
    {
      id: "map",
      icon: MapPin,
      title: "Interactive Maps",
      description: "Explore destinations with detailed maps and route planning",
      color: "bg-blue-500"
    },
    {
      id: "weather",
      icon: Cloud,
      title: "Weather Updates",
      description: "Real-time weather for all Jharkhand destinations",
      color: "bg-green-500"
    },
    {
      id: "events",
      icon: Calendar,
      title: "Local Events",
      description: "Discover festivals, cultural events, and activities",
      color: "bg-purple-500"
    },
    {
      id: "translate",
      icon: Languages,
      title: "Language Support",
      description: "Translate conversations with locals instantly",
      color: "bg-orange-500"
    },
    {
      id: "itinerary",
      icon: Route,
      title: "Trip Planning",
      description: "AI-powered personalized itinerary creation",
      color: "bg-pink-500"
    },
    {
      id: "emergency",
      icon: AlertTriangle,
      title: "Emergency Help",
      description: "Quick access to emergency services and contacts",
      color: "bg-red-500"
    }
  ];

  const quickActions = [
    { icon: Navigation, text: "Find Nearby Attractions", action: () => {} },
    { icon: Camera, text: "Identify Cultural Artifacts", action: () => {} },
    { icon: Phone, text: "Call Local Guide", action: () => {} },
    { icon: CreditCard, text: "Currency Converter", action: () => {} },
    { icon: Users, text: "Connect with Travelers", action: () => {} },
    { icon: Star, text: "Rate & Review Places", action: () => {} }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-3 bg-gradient-hero px-6 py-3 rounded-full text-primary-foreground mb-4">
            <Bot className="h-6 w-6" />
            <span className="font-semibold">AI-Powered Tourism Assistant</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-cultural bg-clip-text text-transparent">
            Your Complete Travel Companion
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Experience Jharkhand with our intelligent tourism assistant. Get real-time help, 
            personalized recommendations, and instant support throughout your journey.
          </p>
        </div>

        {/* Quick Actions Bar */}
        <Card className="mb-8 bg-gradient-to-r from-cultural/10 to-sunset-gold/10 border-0">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Compass className="h-5 w-5 text-primary" />
              Quick Actions
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {quickActions.map((action, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="h-auto flex-col p-4 hover:bg-cultural hover:text-cultural-foreground transition-all duration-300"
                  onClick={action.action}
                >
                  <action.icon className="h-6 w-6 mb-2" />
                  <span className="text-xs text-center">{action.text}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Main Assistance Features */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Feature Cards */}
          <div className="lg:col-span-1 space-y-4">
            <h3 className="text-xl font-bold mb-4">Assistance Features</h3>
            {assistanceFeatures.map((feature) => (
              <Card 
                key={feature.id}
                className={`cursor-pointer transition-all duration-300 hover:shadow-cultural ${
                  activeAssistance === feature.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setActiveAssistance(feature.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${feature.color} text-white`}>
                      <feature.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm">{feature.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{feature.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Active Feature Display */}
          <div className="lg:col-span-2">
            <Card className="h-[600px]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {(() => {
                    const activeFeature = assistanceFeatures.find(f => f.id === activeAssistance);
                    if (activeFeature) {
                      const IconComponent = activeFeature.icon;
                      return (
                        <>
                          <IconComponent className="h-5 w-5" />
                          {activeFeature.title}
                        </>
                      );
                    }
                    return "Tourism Assistant";
                  })()}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {activeAssistance === "map" && <InteractiveMap />}
                {activeAssistance === "weather" && <WeatherWidget />}
                {activeAssistance === "events" && <EventCalendar />}
                {activeAssistance === "translate" && <LanguageTranslator />}
                {activeAssistance === "itinerary" && <ItineraryPlanner />}
                {activeAssistance === "emergency" && <EmergencyServices />}
                {activeAssistance === "overview" && (
                  <div className="space-y-6 text-center">
                    <div className="text-6xl">🏞️</div>
                    <h3 className="text-2xl font-bold">Welcome to Your Travel Assistant</h3>
                    <p className="text-muted-foreground">
                      Select any feature from the left to get started with personalized assistance for your Jharkhand journey.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* AI Chat Integration */}
        <Card className="bg-gradient-to-r from-hero/10 to-cultural/10 border-0">
          <CardContent className="p-8 text-center">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="bg-gradient-hero p-4 rounded-full">
                <MessageSquare className="h-8 w-8 text-primary-foreground" />
              </div>
              <div className="bg-gradient-cultural p-4 rounded-full">
                <Mic className="h-8 w-8 text-cultural-foreground" />
              </div>
              <div className="bg-gradient-sunset p-4 rounded-full">
                <Globe className="h-8 w-8 text-foreground" />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4">Smart AI Assistant</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Our enhanced AI assistant supports voice commands, image recognition, multilingual chat, 
              and provides contextual recommendations based on your location and preferences.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg">
                <Mic className="mr-2 h-5 w-5" />
                Voice Assistant
              </Button>
              <Button variant="cultural" size="lg">
                <Camera className="mr-2 h-5 w-5" />
                Visual Recognition
              </Button>
              <Button variant="outline" size="lg">
                <MessageSquare className="mr-2 h-5 w-5" />
                Text Chat
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Statistics & Trust Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
          {[
            { label: "Active Users", value: "50K+", icon: Users },
            { label: "Languages Supported", value: "12", icon: Languages },
            { label: "Destinations Covered", value: "200+", icon: MapPin },
            { label: "Customer Satisfaction", value: "4.9★", icon: Star }
          ].map((stat, index) => (
            <Card key={index} className="text-center hover:shadow-soft transition-all duration-300">
              <CardContent className="p-6">
                <div className="bg-gradient-cultural p-3 rounded-full w-fit mx-auto mb-4">
                  <stat.icon className="h-6 w-6 text-cultural-foreground" />
                </div>
                <div className="text-2xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default TourismAssistant;