import { useState } from "react";
import { MessageCircle, X, Send, Bot, User, MapPin, Calendar, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "bot",
      content: "Hello! I'm your Jharkhand tourism assistant. How can I help you plan your trip today?",
      time: "now"
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");

  const quickSuggestions = [
    { icon: MapPin, text: "Best places to visit", action: "destinations" },
    { icon: Calendar, text: "Best travel seasons", action: "seasons" },
    { icon: DollarSign, text: "Budget planning", action: "budget" },
    { icon: "🚗", text: "Transportation options", action: "transport" },
    { icon: "🏛️", text: "Cultural guidelines", action: "culture" },
    { icon: "🆘", text: "Emergency contacts", action: "emergency" },
  ];

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      type: "user",
      content: inputMessage,
      time: "now"
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate bot response
    setTimeout(() => {
      let botResponse = "";
      const lowerInput = inputMessage.toLowerCase();

      // Travel Seasons
      if (lowerInput.includes("season") || lowerInput.includes("weather") || lowerInput.includes("climate")) {
        botResponse = "🌤️ **Best Travel Seasons:** Winter (Oct-Mar) is ideal for most destinations. **Netarhat**: Oct-Mar for pleasant weather. **Betla National Park**: Nov-Mar for wildlife spotting. **Waterfalls**: Jun-Sep during monsoon for full flow. **Tribal areas**: Oct-Feb for comfortable temperatures.";
      } 
      // Transportation
      else if (lowerInput.includes("transport") || lowerInput.includes("travel") || lowerInput.includes("reach") || lowerInput.includes("bus") || lowerInput.includes("train")) {
        botResponse = "🚗 **Transportation Options:** **To Ranchi**: Flight/Train to Ranchi, then local transport. **Local**: Government buses (₹20-50), shared taxis (₹100-200), private cabs (₹2000-3000/day). **Bike rental**: ₹500-800/day. **Auto-rickshaw**: ₹10-15/km. Book advance transport for remote tribal areas.";
      }
      // Cultural Guidelines
      else if (lowerInput.includes("culture") || lowerInput.includes("tribal") || lowerInput.includes("customs") || lowerInput.includes("respect")) {
        botResponse = "🏛️ **Cultural Do's & Don'ts:** **DO**: Dress modestly, seek permission before photos, respect sacred sites, buy authentic handicrafts. **DON'T**: Touch religious items without permission, wear revealing clothes in villages, bargain aggressively with tribal artisans. **Tip**: Learn basic Hindi/local greetings. Tribal communities appreciate genuine interest in their culture.";
      }
      // Emergency Contacts
      else if (lowerInput.includes("emergency") || lowerInput.includes("help") || lowerInput.includes("contact") || lowerInput.includes("police")) {
        botResponse = "🆘 **Emergency Contacts:** **Police**: 100 | **Fire**: 101 | **Ambulance**: 108 | **Tourist Helpline**: 1363 | **Jharkhand Tourism**: +91-651-2446916 | **Ranchi Police Control**: +91-651-2446370. **Important**: Save these numbers before visiting remote areas. Always inform someone about your travel plans.";
      }
      // Budget Planning
      else if (lowerInput.includes("budget") || lowerInput.includes("cost") || lowerInput.includes("price")) {
        botResponse = "💰 **Budget Planning:** **Backpacker** (₹1,500-2,500/day): Hostels, local buses, street food. **Mid-range** (₹2,500-5,000/day): Hotels, private transport, restaurants. **Luxury** (₹5,000+/day): Resorts, AC cabs, fine dining. **Tribal handicrafts**: ₹200-2,000. **Safari**: ₹500-1,500. Always keep cash - remote areas have limited ATMs.";
      }
      // Destinations
      else if (lowerInput.includes("netarhat") || lowerInput.includes("hill station")) {
        botResponse = "🏔️ **Netarhat**: Queen of Chotanagpur! **Best time**: Oct-Mar. **Highlights**: Magnolia Point sunrise, sunset viewpoint. **Stay**: Forest rest houses, homestays (₹800-2,000/night). **Transport**: 156km from Ranchi, hire taxi (₹2,500-3,000). **Tip**: Carry warm clothes, book accommodation in advance.";
      } else if (lowerInput.includes("waterfall") || lowerInput.includes("hundru")) {
        botResponse = "💧 **Hundru Falls**: 98m spectacular cascade! **Best time**: Jul-Sep (monsoon). **Entry**: ₹10. **Distance**: 45km from Ranchi. **Transport**: Bus (₹30) or taxi (₹800-1,200). **Safety**: Avoid swimming, slippery rocks during monsoon. **Nearby**: Jonha Falls (22km), perfect for day trip.";
      } else if (lowerInput.includes("wildlife") || lowerInput.includes("betla")) {
        botResponse = "🐅 **Betla National Park**: Tiger reserve with elephants, sloth bears! **Safari**: 6-9 AM, 3-6 PM (₹500-1,500). **Best time**: Nov-Mar. **Stay**: Forest lodges (₹1,200-3,000). **Book**: Online at jharkhandtourism.gov.in. **Distance**: 170km from Ranchi. **Tip**: Carry binoculars, maintain silence during safari.";
      } else if (lowerInput.includes("food") || lowerInput.includes("cuisine")) {
        botResponse = "🍽️ **Jharkhand Cuisine**: **Must-try**: Thekua (sweet), Aloo Chokha, Rugra (mushroom curry), Bamboo shoot curry. **Tribal specialties**: Handia (rice beer), Dhuska (fried bread). **Where**: Tribal homestays for authentic experience. **Vegetarian**: Widely available. **Street food**: Litti-chokha, samosas in cities.";
      } else {
        botResponse = "I'm your comprehensive Jharkhand tourism guide! I can help with travel seasons, transportation, cultural guidelines, budgets, and safety. What would you like to know about exploring Jharkhand? 🏞️";
      }

      const botMessage = {
        id: messages.length + 2,
        type: "bot",
        content: botResponse,
        time: "now"
      };

      setMessages(prev => [...prev, botMessage]);
    }, 1000);

    setInputMessage("");
  };

  const handleQuickAction = (action) => {
    let message = "";
    switch (action) {
      case "destinations":
        message = "What are the best places to visit in Jharkhand?";
        break;
      case "seasons":
        message = "What are the best travel seasons for Jharkhand destinations?";
        break;
      case "budget":
        message = "What should be my budget for visiting Jharkhand?";
        break;
      case "transport":
        message = "What are the transportation options in Jharkhand?";
        break;
      case "culture":
        message = "What are the cultural do's and don'ts for tribal areas?";
        break;
      case "emergency":
        message = "What are the emergency contacts for Jharkhand tourism?";
        break;
    }
    setInputMessage(message);
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 left-6 z-50 h-14 w-14 rounded-full bg-gradient-hero shadow-hero hover:scale-110 transition-all duration-300 animate-bounce-interval"
          size="icon"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 left-6 z-50 w-80 h-96 shadow-hero border-0 bg-card/95 backdrop-blur-md animate-slide-up">
          {/* Header */}
          <CardHeader className="bg-gradient-hero text-primary-foreground p-4 rounded-t-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-full">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">Tourism Assistant</h3>
                  <p className="text-xs opacity-90">Online • Ready to help</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="text-primary-foreground hover:bg-white/20 h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>

          {/* Messages */}
          <CardContent className="p-4 flex-1 overflow-y-auto space-y-3" style={{ height: "240px" }}>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-2 ${message.type === "user" ? "justify-end" : "justify-start"}`}
              >
                {message.type === "bot" && (
                  <div className="bg-primary p-1.5 rounded-full h-8 w-8 flex items-center justify-center">
                    <Bot className="h-4 w-4 text-primary-foreground" />
                  </div>
                )}
                <div
                  className={`max-w-[75%] p-3 rounded-lg text-sm ${
                    message.type === "user"
                      ? "bg-gradient-cultural text-cultural-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {message.content}
                </div>
                {message.type === "user" && (
                  <div className="bg-cultural p-1.5 rounded-full h-8 w-8 flex items-center justify-center">
                    <User className="h-4 w-4 text-cultural-foreground" />
                  </div>
                )}
              </div>
            ))}

            {/* Quick Suggestions */}
            {messages.length === 1 && (
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground text-center">Quick suggestions:</p>
                {quickSuggestions.map((suggestion, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className="w-full justify-start text-xs"
                    onClick={() => handleQuickAction(suggestion.action)}
                  >
                    {typeof suggestion.icon === 'string' ? (
                      <span className="mr-2 text-xs">{suggestion.icon}</span>
                    ) : (
                      <suggestion.icon className="mr-2 h-3 w-3" />
                    )}
                    {suggestion.text}
                  </Button>
                ))}
              </div>
            )}
          </CardContent>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <Input
                placeholder="Ask me anything about Jharkhand..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                className="flex-1 text-sm"
              />
              <Button
                variant="hero"
                size="icon"
                onClick={handleSendMessage}
                disabled={!inputMessage.trim()}
                className="h-10 w-10"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  );
};

export default ChatBot;