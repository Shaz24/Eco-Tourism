import { useEffect, useRef, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Navigation, Layers, Search } from "lucide-react";

const InteractiveMap = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const [mapboxToken, setMapboxToken] = useState("");
  const [showTokenInput, setShowTokenInput] = useState(true);

  const popularDestinations = [
    { name: "Netarhat", coords: [24.1667, 84.2667], description: "Hill Station" },
    { name: "Hundru Falls", coords: [23.4667, 85.3167], description: "Waterfall" },
    { name: "Betla National Park", coords: [23.9167, 84.2000], description: "Wildlife" },
    { name: "Jonha Falls", coords: [23.4333, 85.3500], description: "Waterfall" },
    { name: "Ranchi", coords: [23.3441, 85.3096], description: "Capital City" }
  ];

  const initializeMap = async () => {
    if (!mapboxToken.trim()) return;
    
    try {
      const mapboxgl = await import('mapbox-gl');
      await import('mapbox-gl/dist/mapbox-gl.css');
      
      if (!mapContainer.current) return;

      (mapboxgl as any).accessToken = mapboxToken;
      
      const map = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/outdoors-v12',
        center: [85.3096, 23.3441], // Jharkhand center
        zoom: 7,
        pitch: 45,
      });

      // Add navigation controls
      map.addControl(new mapboxgl.NavigationControl(), 'top-right');

      // Add markers for destinations
      popularDestinations.forEach(dest => {
        const marker = new mapboxgl.Marker({
          color: '#FF6B35'
        })
        .setLngLat([dest.coords[1], dest.coords[0]])
        .setPopup(
          new mapboxgl.Popup({ offset: 25 })
          .setHTML(`
            <div class="p-2">
              <h3 class="font-bold">${dest.name}</h3>
              <p class="text-sm text-gray-600">${dest.description}</p>
            </div>
          `)
        )
        .addTo(map);
      });

      setShowTokenInput(false);
    } catch (error) {
      console.error('Error initializing map:', error);
    }
  };

  if (showTokenInput) {
    return (
      <div className="space-y-4 text-center p-8">
        <MapPin className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold">Interactive Map</h3>
        <p className="text-sm text-muted-foreground mb-4">
          To use the interactive map, please enter your Mapbox public token.
          Get your free token at <a href="https://mapbox.com" target="_blank" rel="noopener noreferrer" className="text-primary underline">mapbox.com</a>
        </p>
        <div className="flex gap-2 max-w-md mx-auto">
          <Input
            placeholder="Enter Mapbox public token"
            value={mapboxToken}
            onChange={(e) => setMapboxToken(e.target.value)}
            className="flex-1"
          />
          <Button onClick={initializeMap} disabled={!mapboxToken.trim()}>
            Load Map
          </Button>
        </div>
        
        {/* Destinations List as fallback */}
        <div className="mt-8">
          <h4 className="font-semibold mb-4">Popular Destinations</h4>
          <div className="grid grid-cols-1 gap-3">
            {popularDestinations.map((dest, index) => (
              <Card key={index} className="hover:shadow-soft transition-all duration-300">
                <CardContent className="p-4 flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div className="flex-1 text-left">
                    <h5 className="font-medium">{dest.name}</h5>
                    <p className="text-sm text-muted-foreground">{dest.description}</p>
                  </div>
                  <Badge variant="outline">{dest.coords[0].toFixed(2)}, {dest.coords[1].toFixed(2)}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Jharkhand Interactive Map</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Search className="h-4 w-4 mr-2" />
            Search
          </Button>
          <Button variant="outline" size="sm">
            <Layers className="h-4 w-4 mr-2" />
            Layers
          </Button>
          <Button variant="outline" size="sm">
            <Navigation className="h-4 w-4 mr-2" />
            Route
          </Button>
        </div>
      </div>
      
      <div ref={mapContainer} className="w-full h-96 rounded-lg shadow-lg" />
      
      {/* Map Legend */}
      <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
          <span>Tourist Destinations</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span>National Parks</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          <span>Waterfalls</span>
        </div>
      </div>
    </div>
  );
};

export default InteractiveMap;