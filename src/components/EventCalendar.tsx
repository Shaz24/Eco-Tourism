import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Clock, Users, Star, ChevronLeft, ChevronRight } from "lucide-react";

const EventCalendar = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Events", color: "bg-gray-500" },
    { id: "festival", name: "Festivals", color: "bg-purple-500" },
    { id: "cultural", name: "Cultural", color: "bg-blue-500" },
    { id: "music", name: "Music", color: "bg-green-500" },
    { id: "dance", name: "Dance", color: "bg-pink-500" },
    { id: "crafts", name: "Handicrafts", color: "bg-orange-500" }
  ];

  const events = [
    {
      id: 1,
      title: "Sarhul Festival",
      date: "2024-03-15",
      location: "Ranchi",
      category: "festival",
      description: "Traditional spring festival of the tribal communities",
      duration: "3 days",
      popularity: 4.8,
      image: "🌸"
    },
    {
      id: 2,
      title: "Karma Festival",
      date: "2024-09-22",
      location: "Gumla",
      category: "festival",
      description: "Harvest festival celebrated with dance and music",
      duration: "2 days",
      popularity: 4.6,
      image: "🌾"
    },
    {
      id: 3,
      title: "Tribal Folk Dance Performance",
      date: "2024-10-05",
      location: "Jamshedpur",
      category: "dance",
      description: "Traditional Santali and Ho dance performances",
      duration: "1 day",
      popularity: 4.4,
      image: "💃"
    },
    {
      id: 4,
      title: "Handicrafts Exhibition",
      date: "2024-11-12",
      location: "Ranchi",
      category: "crafts",
      description: "Exhibition of traditional tribal handicrafts and art",
      duration: "5 days",
      popularity: 4.2,
      image: "🎨"
    },
    {
      id: 5,
      title: "Tusu Festival",
      date: "2024-01-14",
      location: "Dhanbad",
      category: "festival",
      description: "Winter harvest festival with folk songs and dance",
      duration: "2 days",
      popularity: 4.7,
      image: "🎵"
    },
    {
      id: 6,
      title: "Chhau Dance Festival",
      date: "2024-12-20",
      location: "Saraikela",
      category: "dance",
      description: "World-famous masked dance festival",
      duration: "3 days",
      popularity: 4.9,
      image: "🎭"
    },
    {
      id: 7,
      title: "Tribal Music Concert",
      date: "2024-08-15",
      location: "Chaibasa",
      category: "music",
      description: "Traditional tribal music and instruments showcase",
      duration: "1 day",
      popularity: 4.3,
      image: "🎶"
    },
    {
      id: 8,
      title: "Karam Puja Celebration",
      date: "2024-09-10",
      location: "Lohardaga",
      category: "cultural",
      description: "Religious celebration with community participation",
      duration: "1 day",
      popularity: 4.5,
      image: "🙏"
    }
  ];

  const filteredEvents = selectedCategory === "all" 
    ? events 
    : events.filter(event => event.category === selectedCategory);

  const upcomingEvents = filteredEvents
    .filter(event => new Date(event.date).getTime() >= new Date().getTime())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 6);

  const pastEvents = filteredEvents
    .filter(event => new Date(event.date).getTime() < new Date().getTime())
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const isUpcoming = (dateString) => new Date(dateString).getTime() >= new Date().getTime();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Local Events & Festivals
        </h3>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm font-medium px-3">
            {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
          </span>
          <Button variant="outline" size="sm">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={selectedCategory === category.id ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category.id)}
            className="text-xs"
          >
            <div className={`w-2 h-2 rounded-full ${category.color} mr-2`}></div>
            {category.name}
          </Button>
        ))}
      </div>

      {/* Upcoming Events */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Upcoming Events</CardTitle>
        </CardHeader>
        <CardContent>
          {upcomingEvents.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No upcoming events in this category</p>
            </div>
          ) : (
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="border border-border rounded-lg p-4 hover:shadow-soft transition-all duration-300">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="text-3xl">{event.image}</div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-lg">{event.title}</h4>
                        <p className="text-sm text-muted-foreground mb-2">{event.description}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {formatDate(event.date)}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {event.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {event.duration}
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-yellow-500" />
                            {event.popularity}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Badge className={categories.find(c => c.id === event.category)?.color}>
                        {categories.find(c => c.id === event.category)?.name}
                      </Badge>
                      <Button variant="outline" size="sm">
                        Learn More
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Past Events */}
      {pastEvents.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Past Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {pastEvents.map((event) => (
                <div key={event.id} className="border border-border rounded-lg p-4 opacity-75 hover:opacity-100 transition-opacity">
                  <div className="text-2xl mb-2">{event.image}</div>
                  <h5 className="font-medium mb-1">{event.title}</h5>
                  <div className="text-xs text-muted-foreground mb-2">
                    {formatDate(event.date)} • {event.location}
                  </div>
                  <Badge variant="outline" className="text-xs">
                    Completed
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Cultural Calendar Info */}
      <Card className="bg-gradient-cultural/10">
        <CardContent className="p-4">
          <h4 className="font-semibold mb-2 flex items-center gap-2">
            <Users className="h-4 w-4" />
            Cultural Calendar Tips
          </h4>
          <div className="text-sm text-muted-foreground space-y-1">
            <p>• Many tribal festivals follow lunar calendar - dates may vary</p>
            <p>• Photography may be restricted during religious ceremonies</p>
            <p>• Participate respectfully and follow local customs</p>
            <p>• Book accommodations early during major festivals</p>
            <p>• Local guides can provide cultural context and significance</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EventCalendar;