import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Users, 
  DollarSign, 
  Plus, 
  Trash2, 
  Star,
  Route,
  Camera,
  Utensils,
  Bed
} from "lucide-react";

const ItineraryPlanner = () => {
  const [tripData, setTripData] = useState({
    duration: 3,
    budget: "medium",
    travelers: 2,
    interests: [],
    startDate: "",
    baseLocation: "Ranchi"
  });
  
  const [customItinerary, setCustomItinerary] = useState([]);
  const [generatedItinerary, setGeneratedItinerary] = useState(null);

  const interests = [
    { id: "nature", name: "Nature & Waterfalls", icon: "🏞️" },
    { id: "wildlife", name: "Wildlife Safari", icon: "🐅" },
    { id: "culture", name: "Tribal Culture", icon: "🎭" },
    { id: "adventure", name: "Adventure Sports", icon: "🧗" },
    { id: "photography", name: "Photography", icon: "📸" },
    { id: "handicrafts", name: "Handicrafts Shopping", icon: "🎨" },
    { id: "festivals", name: "Local Festivals", icon: "🎉" },
    { id: "food", name: "Local Cuisine", icon: "🍽️" }
  ];

  const budgetOptions = [
    { id: "budget", name: "Budget", range: "₹1,500-2,500/day", color: "bg-green-500" },
    { id: "medium", name: "Mid-range", range: "₹2,500-5,000/day", color: "bg-blue-500" },
    { id: "luxury", name: "Luxury", range: "₹5,000+/day", color: "bg-purple-500" }
  ];

  const generateItinerary = () => {
    // Mock AI-generated itinerary based on preferences
    const mockItinerary = {
      title: `${tripData.duration}-Day Jharkhand Adventure`,
      totalCost: tripData.budget === "budget" ? 4500 : tripData.budget === "medium" ? 12000 : 25000,
      days: [
        {
          day: 1,
          title: "Arrival & Ranchi Exploration",
          activities: [
            { time: "09:00", activity: "Arrival in Ranchi", type: "transport", icon: "✈️" },
            { time: "11:00", activity: "Check-in to hotel", type: "accommodation", icon: "🏨" },
            { time: "14:00", activity: "Lunch at local restaurant", type: "food", icon: "🍽️" },
            { time: "16:00", activity: "Ranchi Lake visit", type: "sightseeing", icon: "🏞️" },
            { time: "18:00", activity: "Local market shopping", type: "shopping", icon: "🛍️" }
          ]
        },
        {
          day: 2,
          title: "Netarhat Hill Station",
          activities: [
            { time: "06:00", activity: "Early breakfast", type: "food", icon: "🍽️" },
            { time: "07:00", activity: "Drive to Netarhat (3 hours)", type: "transport", icon: "🚗" },
            { time: "11:00", activity: "Magnolia Point sunrise view", type: "sightseeing", icon: "🌅" },
            { time: "14:00", activity: "Lunch at local dhaba", type: "food", icon: "🍽️" },
            { time: "16:00", activity: "Sunset Point visit", type: "sightseeing", icon: "🌇" },
            { time: "19:00", activity: "Stay at forest guest house", type: "accommodation", icon: "🏠" }
          ]
        },
        {
          day: 3,
          title: "Waterfalls & Departure",
          activities: [
            { time: "08:00", activity: "Breakfast", type: "food", icon: "🍽️" },
            { time: "09:00", activity: "Drive to Hundru Falls", type: "transport", icon: "🚗" },
            { time: "11:00", activity: "Hundru Falls exploration", type: "sightseeing", icon: "💧" },
            { time: "13:00", activity: "Picnic lunch near falls", type: "food", icon: "🧺" },
            { time: "15:00", activity: "Photography session", type: "activity", icon: "📸" },
            { time: "17:00", activity: "Return to Ranchi", type: "transport", icon: "🚗" },
            { time: "20:00", activity: "Departure", type: "transport", icon: "✈️" }
          ]
        }
      ]
    };
    
    setGeneratedItinerary(mockItinerary);
  };

  const toggleInterest = (interest) => {
    setTripData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const addCustomActivity = () => {
    setCustomItinerary(prev => [...prev, {
      id: Date.now(),
      day: 1,
      time: "09:00",
      activity: "",
      location: "",
      notes: ""
    }]);
  };

  const removeCustomActivity = (id) => {
    setCustomItinerary(prev => prev.filter(item => item.id !== id));
  };

  const updateCustomActivity = (id, field, value) => {
    setCustomItinerary(prev => prev.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  return (
    <div className="space-y-6">
      {/* Trip Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Route className="h-5 w-5" />
            Plan Your Jharkhand Trip
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Basic Trip Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Duration (days)</label>
              <Input
                type="number"
                min="1"
                max="15"
                value={tripData.duration}
                onChange={(e) => setTripData(prev => ({ ...prev, duration: parseInt(e.target.value) }))}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Travelers</label>
              <Input
                type="number"
                min="1"
                max="20"
                value={tripData.travelers}
                onChange={(e) => setTripData(prev => ({ ...prev, travelers: parseInt(e.target.value) }))}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Start Date</label>
              <Input
                type="date"
                value={tripData.startDate}
                onChange={(e) => setTripData(prev => ({ ...prev, startDate: e.target.value }))}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Base Location</label>
              <select 
                value={tripData.baseLocation}
                onChange={(e) => setTripData(prev => ({ ...prev, baseLocation: e.target.value }))}
                className="w-full p-2 border border-border rounded-md bg-background"
              >
                <option value="Ranchi">Ranchi</option>
                <option value="Jamshedpur">Jamshedpur</option>
                <option value="Dhanbad">Dhanbad</option>
                <option value="Bokaro">Bokaro</option>
              </select>
            </div>
          </div>

          {/* Budget Selection */}
          <div>
            <label className="text-sm font-medium mb-3 block">Budget Range</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {budgetOptions.map((option) => (
                <Button
                  key={option.id}
                  variant={tripData.budget === option.id ? "default" : "outline"}
                  className="h-auto p-4 flex-col"
                  onClick={() => setTripData(prev => ({ ...prev, budget: option.id }))}
                >
                  <div className={`w-4 h-4 rounded-full ${option.color} mb-2`}></div>
                  <div className="font-medium">{option.name}</div>
                  <div className="text-xs text-muted-foreground">{option.range}</div>
                </Button>
              ))}
            </div>
          </div>

          {/* Interests Selection */}
          <div>
            <label className="text-sm font-medium mb-3 block">Your Interests</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {interests.map((interest) => (
                <Button
                  key={interest.id}
                  variant={tripData.interests.includes(interest.id) ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleInterest(interest.id)}
                  className="justify-start"
                >
                  <span className="mr-2">{interest.icon}</span>
                  {interest.name}
                </Button>
              ))}
            </div>
          </div>

          <Button onClick={generateItinerary} className="w-full" size="lg">
            Generate AI Itinerary
          </Button>
        </CardContent>
      </Card>

      {/* Generated Itinerary */}
      {generatedItinerary && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{generatedItinerary.title}</span>
              <Badge className="bg-green-500">
                Total: ₹{generatedItinerary.totalCost.toLocaleString()}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {generatedItinerary.days.map((day) => (
                <div key={day.day} className="border border-border rounded-lg p-4">
                  <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Day {day.day}: {day.title}
                  </h4>
                  <div className="space-y-3">
                    {day.activities.map((activity, index) => (
                      <div key={index} className="flex items-center gap-4 p-3 bg-muted/30 rounded-lg">
                        <div className="text-2xl">{activity.icon}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm font-medium">{activity.time}</span>
                            <Badge variant="outline" className="text-xs">
                              {activity.type}
                            </Badge>
                          </div>
                          <div className="font-medium">{activity.activity}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Custom Itinerary Builder */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Custom Itinerary Builder
            </span>
            <Button onClick={addCustomActivity} size="sm">
              Add Activity
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {customItinerary.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Route className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No custom activities added yet. Start building your personalized itinerary!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {customItinerary.map((item) => (
                <div key={item.id} className="border border-border rounded-lg p-4">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-3">
                    <div>
                      <label className="text-xs font-medium mb-1 block">Day</label>
                      <Input
                        type="number"
                        min="1"
                        value={item.day}
                        onChange={(e) => updateCustomActivity(item.id, 'day', parseInt(e.target.value))}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium mb-1 block">Time</label>
                      <Input
                        type="time"
                        value={item.time}
                        onChange={(e) => updateCustomActivity(item.id, 'time', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium mb-1 block">Location</label>
                      <Input
                        placeholder="Location"
                        value={item.location}
                        onChange={(e) => updateCustomActivity(item.id, 'location', e.target.value)}
                      />
                    </div>
                    <div className="flex items-end">
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => removeCustomActivity(item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <label className="text-xs font-medium mb-1 block">Activity</label>
                      <Input
                        placeholder="What do you want to do?"
                        value={item.activity}
                        onChange={(e) => updateCustomActivity(item.id, 'activity', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium mb-1 block">Notes</label>
                      <Textarea
                        placeholder="Additional notes or requirements"
                        rows={2}
                        value={item.notes}
                        onChange={(e) => updateCustomActivity(item.id, 'notes', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Travel Tips */}
      <Card className="bg-gradient-cultural/10">
        <CardContent className="p-4">
          <h4 className="font-semibold mb-2">Itinerary Planning Tips</h4>
          <div className="text-sm text-muted-foreground space-y-1">
            <p>• Allow extra time for travel between destinations</p>
            <p>• Book accommodations in advance during peak season</p>
            <p>• Keep backup plans for weather-dependent activities</p>
            <p>• Include buffer time for spontaneous discoveries</p>
            <p>• Consider local festivals and events in your dates</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ItineraryPlanner;