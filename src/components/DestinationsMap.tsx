import React, { useEffect, useRef, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Eye, Search, Navigation, Layers, RotateCcw, ZoomIn, ZoomOut, Star, ExternalLink, Clock } from "lucide-react";

interface Destination {
  id: number;
  name: string;
  coordinates: [number, number]; // [lng, lat]
  description: string;
  image: string;
  rating: number;
}

const DestinationsMap = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<google.maps.Map | null>(null);
  const markers = useRef<google.maps.Marker[]>([]);
  const [googleMapsApiKey] = useState('AIzaSyCea1Su6SsYzlmNc_ck7pGMq5HM5j99__c');
  const [showApiKeyInput, setShowApiKeyInput] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mapType, setMapType] = useState<string>('terrain');
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [hoveredDestination, setHoveredDestination] = useState<Destination | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const destinations: Destination[] = [
    {
      id: 1,
      name: "Netarhat",
      coordinates: [84.2617, 23.4675],
      description: "The Queen of Chotanagpur",
      image: "/src/assets/netarhat-hero.jpg",
      rating: 4.8
    },
    {
      id: 2,
      name: "Betla National Park", 
      coordinates: [84.1858, 23.8833],
      description: "Wildlife sanctuary with tigers",
      image: "/src/assets/betla-hero.jpg",
      rating: 4.6
    },
    {
      id: 3,
      name: "Hundru Falls",
      coordinates: [85.3094, 23.4239],
      description: "98-meter spectacular waterfall",
      image: "/src/assets/hundru-hero.jpg", 
      rating: 4.7
    }
  ];

  const initializeMap = async (apiKey: string) => {
    if (!mapContainer.current) return;

    try {
      const loader = new Loader({
        apiKey: apiKey,
        version: 'weekly',
        libraries: ['places']
      });

      await loader.load();
      
      // Now google is available globally
      map.current = new google.maps.Map(mapContainer.current, {
        center: { lat: 23.6, lng: 84.5 }, // Center of Jharkhand
        zoom: 8,
        mapTypeId: google.maps.MapTypeId.TERRAIN,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: true,
        zoomControl: false,
      });

      // Add markers for destinations
      destinations.forEach((destination) => {
        const marker = new google.maps.Marker({
          position: { lat: destination.coordinates[1], lng: destination.coordinates[0] },
          map: map.current!,
          title: destination.name,
          icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 12,
            fillColor: '#2563eb',
            fillOpacity: 1,
            strokeColor: '#ffffff',
            strokeWeight: 3,
          },
          animation: google.maps.Animation.DROP,
        });

        const infoWindow = new google.maps.InfoWindow({
          content: `
            <div style="padding: 16px; min-width: 220px; font-family: system-ui; border-radius: 8px;">
              <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
                <img src="${destination.image}" alt="${destination.name}" 
                     style="width: 56px; height: 56px; object-fit: cover; border-radius: 12px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
                <div style="flex: 1;">
                  <h3 style="font-weight: 600; font-size: 18px; margin: 0 0 4px 0; color: #111827;">${destination.name}</h3>
                  <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 4px;">
                    <span style="color: #fbbf24; font-size: 16px;">★</span>
                    <span style="font-size: 14px; font-weight: 500; color: #374151;">${destination.rating}</span>
                  </div>
                  <p style="font-size: 13px; color: #6b7280; margin: 0;">${destination.description}</p>
                </div>
              </div>
              <div style="display: flex; gap: 8px;">
                <button onclick="window.open('https://www.google.com/maps/dir/?api=1&destination=${destination.coordinates[1]},${destination.coordinates[0]}', '_blank')"
                        style="flex: 1; background: #2563eb; color: white; padding: 10px 16px; border: none; border-radius: 8px; font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; justify-content: center; gap: 6px;">
                  <span style="font-size: 12px;">🧭</span> Directions
                </button>
                <button onclick="alert('Opening destination details...')"
                        style="background: #f3f4f6; color: #374151; padding: 10px 12px; border: none; border-radius: 8px; font-size: 14px; cursor: pointer; transition: all 0.2s;">
                  ℹ️
                </button>
              </div>
            </div>
          `
        });

        // Enhanced marker interactions
        marker.addListener('click', () => {
          setSelectedDestination(destination);
          setIsTransitioning(true);
          
          // Smooth pan and zoom with animation
          map.current?.panTo({ lat: destination.coordinates[1], lng: destination.coordinates[0] });
          setTimeout(() => {
            map.current?.setZoom(14);
            infoWindow.open(map.current!, marker);
            setIsTransitioning(false);
          }, 300);
        });

        marker.addListener('mouseover', () => {
          setHoveredDestination(destination);
          marker.setIcon({
            path: google.maps.SymbolPath.CIRCLE,
            scale: 16,
            fillColor: '#1d4ed8',
            fillOpacity: 1,
            strokeColor: '#ffffff',
            strokeWeight: 4,
          });
        });

        marker.addListener('mouseout', () => {
          setHoveredDestination(null);
          marker.setIcon({
            path: google.maps.SymbolPath.CIRCLE,
            scale: 12,
            fillColor: '#2563eb',
            fillOpacity: 1,
            strokeColor: '#ffffff',
            strokeWeight: 3,
          });
        });

        markers.current.push(marker);
      });

      setIsMapLoaded(true);
      setShowApiKeyInput(false);
    } catch (error) {
      console.error('Error loading Google Maps:', error);
      alert('Failed to load Google Maps. Please check your API key.');
    }
  };

  const searchDestinations = (query: string) => {
    const filtered = destinations.filter(dest => 
      dest.name.toLowerCase().includes(query.toLowerCase()) ||
      dest.description.toLowerCase().includes(query.toLowerCase())
    );
    return filtered;
  };

  const flyToDestination = (destination: Destination) => {
    if (map.current) {
      setIsTransitioning(true);
      setSelectedDestination(destination);
      
      // Smooth transition with multiple steps
      map.current.panTo({ lat: destination.coordinates[1], lng: destination.coordinates[0] });
      
      setTimeout(() => {
        map.current?.setZoom(15);
        setTimeout(() => {
          setIsTransitioning(false);
        }, 400);
      }, 500);
    }
  };

  const changeMapType = (newMapType: string) => {
    if (map.current) {
      let googleMapType: google.maps.MapTypeId;
      switch (newMapType) {
        case 'satellite':
          googleMapType = google.maps.MapTypeId.SATELLITE;
          break;
        case 'roadmap':
          googleMapType = google.maps.MapTypeId.ROADMAP;
          break;
        case 'terrain':
        default:
          googleMapType = google.maps.MapTypeId.TERRAIN;
          break;
      }
      map.current.setMapTypeId(googleMapType);
      setMapType(newMapType);
    }
  };

  const resetMapView = () => {
    if (map.current) {
      map.current.panTo({ lat: 23.6, lng: 84.5 });
      map.current.setZoom(8);
      setSelectedDestination(null);
    }
  };

  const zoomIn = () => {
    if (map.current) {
      const currentZoom = map.current.getZoom() || 8;
      map.current.setZoom(currentZoom + 1);
    }
  };

  const zoomOut = () => {
    if (map.current) {
      const currentZoom = map.current.getZoom() || 8;
      map.current.setZoom(currentZoom - 1);
    }
  };

  const handleApiKeySubmit = () => {
    if (googleMapsApiKey.trim()) {
      initializeMap(googleMapsApiKey.trim());
    }
  };

  useEffect(() => {
    initializeMap(googleMapsApiKey);
  }, [googleMapsApiKey]);

  useEffect(() => {
    return () => {
      markers.current.forEach(marker => marker.setMap(null));
      markers.current = [];
    };
  }, []);

  const filteredDestinations = searchDestinations(searchQuery);

  return (
    <div className="w-full h-[600px] relative rounded-lg overflow-hidden shadow-lg">
      <div ref={mapContainer} className="absolute inset-0" />
      
      {/* Search Bar */}
      {isMapLoaded && (
        <div className="absolute top-4 left-4 right-4 z-10">
          <Card className="shadow-lg">
            <CardContent className="p-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search destinations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4"
                />
              </div>
              {searchQuery && (
                <div className="mt-3 space-y-2 max-h-40 overflow-y-auto animate-fade-in">
                  {filteredDestinations.map((dest) => (
                    <div
                      key={dest.id}
                      onClick={() => flyToDestination(dest)}
                      className="flex items-center gap-3 p-3 hover:bg-muted/50 rounded-lg cursor-pointer transition-all duration-200 hover-scale group border border-transparent hover:border-primary/20 hover:shadow-sm"
                    >
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-primary transition-transform group-hover:scale-110" />
                        {hoveredDestination?.id === dest.id && (
                          <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full animate-pulse" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate group-hover:text-primary transition-colors">{dest.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <p className="text-xs text-muted-foreground truncate">{dest.description}</p>
                          <div className="flex items-center gap-1 text-xs">
                            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                            <span className="font-medium">{dest.rating}</span>
                          </div>
                        </div>
                      </div>
                      <ExternalLink className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Map Controls */}
      {isMapLoaded && (
        <div className="absolute top-4 right-4 z-10 space-y-2 animate-slide-in-right">
          {/* Layer Switcher */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-2">
              <div className="flex flex-col gap-1">
                <Button
                  variant={mapType === 'terrain' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => changeMapType('terrain')}
                  className="w-full justify-start hover-scale transition-all duration-200"
                >
                  <Layers className="w-3 h-3 mr-2" />
                  Terrain
                </Button>
                <Button
                  variant={mapType === 'satellite' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => changeMapType('satellite')}
                  className="w-full justify-start hover-scale transition-all duration-200"
                >
                  <Layers className="w-3 h-3 mr-2" />
                  Satellite
                </Button>
                <Button
                  variant={mapType === 'roadmap' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => changeMapType('roadmap')}
                  className="w-full justify-start hover-scale transition-all duration-200"
                >
                  <Layers className="w-3 h-3 mr-2" />
                  Streets
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Reset View */}
          <Button
            variant="outline"
            size="sm"
            onClick={resetMapView}
            className="w-full hover-scale transition-all duration-200 hover:border-primary/50"
            disabled={isTransitioning}
          >
            <RotateCcw className={`w-3 h-3 mr-2 ${isTransitioning ? 'animate-spin' : ''}`} />
            Reset View
          </Button>
        </div>
      )}

      {/* Custom Zoom Controls */}
      {isMapLoaded && (
        <div className="absolute bottom-4 right-4 z-10 space-y-1 animate-fade-in">
          <Button
            variant="outline"
            size="sm"
            onClick={zoomIn}
            className="w-12 h-12 p-0 hover-scale transition-all duration-200 hover:border-primary/50 group"
            disabled={isTransitioning}
          >
            <ZoomIn className="w-4 h-4 group-hover:scale-110 transition-transform" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={zoomOut}
            className="w-12 h-12 p-0 hover-scale transition-all duration-200 hover:border-primary/50 group"
            disabled={isTransitioning}
          >
            <ZoomOut className="w-4 h-4 group-hover:scale-110 transition-transform" />
          </Button>
        </div>
      )}

      {/* Selected Destination Info */}
      {isMapLoaded && selectedDestination && (
        <div className="absolute bottom-4 left-4 z-10 animate-scale-in">
          <Card className="shadow-xl max-w-sm border-primary/20 hover:shadow-2xl transition-all duration-300">
            <CardContent className="p-5">
              <div className="flex items-start gap-4">
                <div className="relative">
                  <img 
                    src={selectedDestination.image} 
                    alt={selectedDestination.name}
                    className="w-20 h-20 object-cover rounded-xl shadow-md hover-scale transition-transform duration-300"
                  />
                  <div className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full font-medium shadow-md animate-pulse">
                    <Star className="w-3 h-3 inline mr-1 fill-current" />
                    {selectedDestination.rating}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-lg mb-2 text-foreground">{selectedDestination.name}</h4>
                  <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{selectedDestination.description}</p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>Open 24/7</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Navigation className="w-3 h-3" />
                      <span>Public access</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button 
                  variant="default" 
                  size="sm" 
                  className="flex-1 hover-scale transition-all duration-200"
                  onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${selectedDestination.coordinates[1]},${selectedDestination.coordinates[0]}`, '_blank')}
                >
                  <Navigation className="w-3 h-3 mr-2" />
                  Directions
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="hover-scale transition-all duration-200"
                  onClick={() => setSelectedDestination(null)}
                >
                  ✕
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Map Info & Status */}
      {isMapLoaded && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10 animate-fade-in">
          <div className="bg-background/95 backdrop-blur-sm px-4 py-2 rounded-full text-xs text-muted-foreground border shadow-sm flex items-center gap-2 hover:bg-background/100 transition-all duration-200">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>Jharkhand Tourism • Google Maps</span>
            {isTransitioning && (
              <div className="flex items-center gap-1">
                <div className="w-1 h-1 bg-primary rounded-full animate-bounce" />
                <div className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                <div className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DestinationsMap;