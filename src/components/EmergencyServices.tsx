import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  AlertTriangle, 
  Phone, 
  MapPin, 
  Clock, 
  Users, 
  Heart,
  Shield,
  Car,
  Hospital,
  Navigation,
  MessageSquare,
  Copy
} from "lucide-react";

const EmergencyServices = () => {
  const [userLocation, setUserLocation] = useState("");
  const [selectedService, setSelectedService] = useState(null);

  const emergencyNumbers = [
    {
      service: "Police",
      number: "100",
      icon: Shield,
      color: "bg-blue-600",
      description: "Crime, theft, security issues",
      available: "24/7"
    },
    {
      service: "Fire",
      number: "101", 
      icon: AlertTriangle,
      color: "bg-red-600",
      description: "Fire emergencies, rescue operations",
      available: "24/7"
    },
    {
      service: "Ambulance",
      number: "108",
      icon: Heart,
      color: "bg-green-600", 
      description: "Medical emergencies, patient transport",
      available: "24/7"
    },
    {
      service: "Tourist Helpline",
      number: "1363",
      icon: Users,
      color: "bg-purple-600",
      description: "Tourism assistance and information",
      available: "24/7"
    }
  ];

  const localContacts = [
    {
      city: "Ranchi",
      contacts: [
        { service: "Police Control Room", number: "+91-651-2446370" },
        { service: "Tourist Information", number: "+91-651-2446916" },
        { service: "RIMS Hospital", number: "+91-651-2451070" },
        { service: "Railway Enquiry", number: "139" },
        { service: "Airport", number: "+91-651-2491204" }
      ]
    },
    {
      city: "Jamshedpur",
      contacts: [
        { service: "Police Control Room", number: "+91-657-2426888" },
        { service: "MGM Medical College", number: "+91-657-2426666" },
        { service: "Railway Station", number: "+91-657-2426575" },
        { service: "Bus Stand", number: "+91-657-2426777" }
      ]
    },
    {
      city: "Dhanbad",
      contacts: [
        { service: "Police Control Room", number: "+91-326-2300100" },
        { service: "Patliputra Medical College", number: "+91-326-2305555" },
        { service: "Railway Station", number: "+91-326-2304444" }
      ]
    }
  ];

  const safetyTips = [
    {
      category: "General Safety",
      tips: [
        "Always inform someone about your travel plans",
        "Keep emergency contacts saved in your phone",
        "Carry physical copies of important documents",
        "Keep some cash for emergencies"
      ]
    },
    {
      category: "Remote Areas",
      tips: [
        "Travel in groups when visiting tribal areas",
        "Hire local guides for unfamiliar territories", 
        "Carry extra water and basic first aid",
        "Check mobile network coverage beforehand"
      ]
    },
    {
      category: "Health Precautions",
      tips: [
        "Carry basic medications and first aid kit",
        "Drink bottled or purified water",
        "Be cautious with street food",
        "Know location of nearest hospitals"
      ]
    }
  ];

  const quickActions = [
    {
      title: "Share Location",
      description: "Send your current location to emergency contacts",
      icon: MapPin,
      action: () => {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            (position) => {
              const location = `https://maps.google.com/?q=${position.coords.latitude},${position.coords.longitude}`;
              navigator.clipboard.writeText(location);
              alert("Location copied to clipboard!");
            },
            (error) => {
              alert("Unable to get location. Please enable location services.");
            }
          );
        }
      }
    },
    {
      title: "Emergency SMS",
      description: "Send pre-written emergency message",
      icon: MessageSquare,
      action: () => {
        const message = "EMERGENCY: I need help. Please contact local authorities.";
        const smsUrl = `sms:?body=${encodeURIComponent(message)}`;
        window.open(smsUrl);
      }
    },
    {
      title: "Find Hospital",
      description: "Locate nearest medical facility",
      icon: Hospital,
      action: () => {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            (position) => {
              const mapsUrl = `https://maps.google.com/maps?q=hospital+near+${position.coords.latitude},${position.coords.longitude}`;
              window.open(mapsUrl, '_blank');
            }
          );
        }
      }
    },
    {
      title: "Call Taxi",
      description: "Book emergency transportation",
      icon: Car,
      action: () => {
        alert("Feature will open local taxi booking app or provide taxi numbers");
      }
    }
  ];

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  const callNumber = (number) => {
    window.open(`tel:${number}`);
  };

  return (
    <div className="space-y-6">
      {/* Emergency Alert Banner */}
      <Card className="border-red-200 bg-red-50">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-8 w-8 text-red-600" />
            <div>
              <h3 className="font-bold text-red-800">In Case of Emergency</h3>
              <p className="text-sm text-red-700">
                If you're in immediate danger, call the appropriate emergency number immediately. 
                This page provides quick access to help.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Emergency Numbers */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="h-5 w-5" />
            Emergency Numbers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {emergencyNumbers.map((emergency, index) => (
              <div key={index} className="border border-border rounded-lg p-4 hover:shadow-soft transition-all duration-300">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`p-2 rounded-full ${emergency.color} text-white`}>
                    <emergency.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">{emergency.service}</h4>
                    <p className="text-sm text-muted-foreground">{emergency.description}</p>
                  </div>
                  <Badge className="bg-green-100 text-green-800">
                    {emergency.available}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Button 
                    className="flex-1" 
                    onClick={() => callNumber(emergency.number)}
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Call {emergency.number}
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={() => copyToClipboard(emergency.number)}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Emergency Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Emergency Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <Button
                key={index}
                variant="outline"
                className="h-auto flex-col p-4 hover:bg-destructive hover:text-destructive-foreground transition-all duration-300"
                onClick={action.action}
              >
                <action.icon className="h-8 w-8 mb-2" />
                <div className="text-sm font-medium mb-1">{action.title}</div>
                <div className="text-xs text-center text-muted-foreground">{action.description}</div>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Local Emergency Contacts */}
      <Card>
        <CardHeader>
          <CardTitle>Local Emergency Contacts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {localContacts.map((city, cityIndex) => (
              <div key={cityIndex}>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {city.city}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {city.contacts.map((contact, contactIndex) => (
                    <div key={contactIndex} className="flex items-center justify-between p-3 border border-border rounded-lg">
                      <div>
                        <div className="font-medium text-sm">{contact.service}</div>
                        <div className="text-sm text-muted-foreground">{contact.number}</div>
                      </div>
                      <div className="flex gap-1">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => callNumber(contact.number)}
                        >
                          <Phone className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => copyToClipboard(contact.number)}
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Safety Tips */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-800">
            <Shield className="h-5 w-5" />
            Safety Tips for Tourists
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {safetyTips.map((category, index) => (
              <div key={index}>
                <h4 className="font-semibold mb-2 text-blue-800">{category.category}</h4>
                <ul className="space-y-1 text-sm text-blue-700">
                  {category.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Medical Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5" />
            Medical Emergency Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Before Calling Ambulance</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Stay calm and assess the situation</li>
                <li>• Check if the person is conscious and breathing</li>
                <li>• Don't move severely injured persons unless absolutely necessary</li>
                <li>• Be ready to provide exact location details</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Information to Provide</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Your exact location with landmarks</li>
                <li>• Nature of emergency or injury</li>
                <li>• Number of people involved</li>
                <li>• Your contact number</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EmergencyServices;