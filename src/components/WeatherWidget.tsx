import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Cloud, Sun, CloudRain, Wind, Thermometer, Droplets, Eye } from "lucide-react";

const WeatherWidget = () => {
  const [selectedCity, setSelectedCity] = useState("Ranchi");
  const [weatherData, setWeatherData] = useState(null);

  const cities = [
    "Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Deoghar", 
    "Netarhat", "Khunti", "Gumla", "Hazaribagh", "Dumka"
  ];

  // Mock weather data - in real implementation, this would be an API call
  const mockWeatherData = {
    Ranchi: {
      current: { temp: 28, condition: "Partly Cloudy", humidity: 65, windSpeed: 12, visibility: 8 },
      forecast: [
        { day: "Today", high: 32, low: 22, condition: "Sunny", icon: Sun },
        { day: "Tomorrow", high: 30, low: 20, condition: "Cloudy", icon: Cloud },
        { day: "Wed", high: 28, low: 18, condition: "Rain", icon: CloudRain },
        { day: "Thu", high: 26, low: 16, condition: "Rain", icon: CloudRain },
        { day: "Fri", high: 29, low: 19, condition: "Sunny", icon: Sun }
      ]
    },
    Jamshedpur: {
      current: { temp: 32, condition: "Sunny", humidity: 58, windSpeed: 8, visibility: 10 },
      forecast: [
        { day: "Today", high: 35, low: 24, condition: "Sunny", icon: Sun },
        { day: "Tomorrow", high: 33, low: 22, condition: "Partly Cloudy", icon: Cloud },
        { day: "Wed", high: 30, low: 20, condition: "Cloudy", icon: Cloud },
        { day: "Thu", high: 28, low: 18, condition: "Rain", icon: CloudRain },
        { day: "Fri", high: 31, low: 21, condition: "Sunny", icon: Sun }
      ]
    },
    Netarhat: {
      current: { temp: 18, condition: "Cool", humidity: 78, windSpeed: 15, visibility: 6 },
      forecast: [
        { day: "Today", high: 22, low: 12, condition: "Cloudy", icon: Cloud },
        { day: "Tomorrow", high: 20, low: 10, condition: "Rain", icon: CloudRain },
        { day: "Wed", high: 18, low: 8, condition: "Rain", icon: CloudRain },
        { day: "Thu", high: 16, low: 6, condition: "Cloudy", icon: Cloud },
        { day: "Fri", high: 19, low: 9, condition: "Partly Cloudy", icon: Cloud }
      ]
    }
  };

  useEffect(() => {
    // Simulate API call delay
    const timer = setTimeout(() => {
      setWeatherData(mockWeatherData[selectedCity] || mockWeatherData.Ranchi);
    }, 500);

    return () => clearTimeout(timer);
  }, [selectedCity]);

  const getWeatherIcon = (condition) => {
    switch (condition.toLowerCase()) {
      case "sunny": return <Sun className="h-8 w-8 text-yellow-500" />;
      case "cloudy": 
      case "partly cloudy": return <Cloud className="h-8 w-8 text-gray-500" />;
      case "rain": return <CloudRain className="h-8 w-8 text-blue-500" />;
      default: return <Sun className="h-8 w-8 text-yellow-500" />;
    }
  };

  const getTravelAdvice = (temp, condition) => {
    if (temp > 35) return { advice: "Very hot - carry water and stay hydrated", color: "bg-red-100 text-red-800" };
    if (temp > 30) return { advice: "Hot weather - light clothing recommended", color: "bg-orange-100 text-orange-800" };
    if (temp < 15) return { advice: "Cool weather - carry warm clothes", color: "bg-blue-100 text-blue-800" };
    if (condition.toLowerCase().includes("rain")) return { advice: "Rainy - carry umbrella and waterproof gear", color: "bg-blue-100 text-blue-800" };
    return { advice: "Perfect weather for sightseeing!", color: "bg-green-100 text-green-800" };
  };

  return (
    <div className="space-y-6">
      {/* City Selector */}
      <div className="flex flex-wrap gap-2">
        {cities.map((city) => (
          <Button
            key={city}
            variant={selectedCity === city ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCity(city)}
            className="text-xs"
          >
            {city}
          </Button>
        ))}
      </div>

      {!weatherData ? (
        <div className="text-center py-8">
          <Cloud className="h-12 w-12 mx-auto text-muted-foreground animate-pulse mb-4" />
          <p className="text-muted-foreground">Loading weather data...</p>
        </div>
      ) : (
        <>
          {/* Current Weather */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Current Weather in {selectedCity}</span>
                {getWeatherIcon(weatherData.current.condition)}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="text-center">
                  <Thermometer className="h-6 w-6 mx-auto mb-2 text-orange-500" />
                  <div className="text-2xl font-bold">{weatherData.current.temp}°C</div>
                  <div className="text-sm text-muted-foreground">Temperature</div>
                </div>
                <div className="text-center">
                  <Droplets className="h-6 w-6 mx-auto mb-2 text-blue-500" />
                  <div className="text-2xl font-bold">{weatherData.current.humidity}%</div>
                  <div className="text-sm text-muted-foreground">Humidity</div>
                </div>
                <div className="text-center">
                  <Wind className="h-6 w-6 mx-auto mb-2 text-gray-500" />
                  <div className="text-2xl font-bold">{weatherData.current.windSpeed}</div>
                  <div className="text-sm text-muted-foreground">km/h Wind</div>
                </div>
                <div className="text-center">
                  <Eye className="h-6 w-6 mx-auto mb-2 text-green-500" />
                  <div className="text-2xl font-bold">{weatherData.current.visibility}</div>
                  <div className="text-sm text-muted-foreground">km Visibility</div>
                </div>
              </div>
              
              {/* Travel Advice */}
              <div className="mt-4">
                <Badge className={getTravelAdvice(weatherData.current.temp, weatherData.current.condition).color}>
                  {getTravelAdvice(weatherData.current.temp, weatherData.current.condition).advice}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* 5-Day Forecast */}
          <Card>
            <CardHeader>
              <CardTitle>5-Day Forecast</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-5 gap-4">
                {weatherData.forecast.map((day, index) => (
                  <div key={index} className="text-center">
                    <div className="text-sm font-medium mb-2">{day.day}</div>
                    <div className="mb-2">
                      <day.icon className="h-6 w-6 mx-auto text-primary" />
                    </div>
                    <div className="text-lg font-bold">{day.high}°</div>
                    <div className="text-sm text-muted-foreground">{day.low}°</div>
                    <div className="text-xs text-muted-foreground mt-1">{day.condition}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Weather Tips */}
          <Card className="bg-gradient-cultural/10">
            <CardContent className="p-4">
              <h4 className="font-semibold mb-2">Weather Tips for Tourists</h4>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>• Best time to visit waterfalls: During monsoon (June-September)</p>
                <p>• Hill stations like Netarhat: October-March for pleasant weather</p>
                <p>• Wildlife safaris at Betla: Early morning and evening</p>
                <p>• Always check weather before trekking or outdoor activities</p>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
};

export default WeatherWidget;