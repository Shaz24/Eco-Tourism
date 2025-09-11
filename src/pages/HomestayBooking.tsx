import { ArrowLeft, Phone, Mail, MessageCircle, MapPin, Clock, Users, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";

const HomestayBooking = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link to="/homestays" className="inline-flex items-center gap-2 text-primary hover:text-primary-glow mb-8">
          <ArrowLeft className="h-4 w-4" />
          Back to Homestays
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            How to Book{" "}
            <span className="bg-gradient-cultural bg-clip-text text-transparent">
              Your Homestay
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Connect directly with local hosts and tribal communities for an authentic cultural experience
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Booking Process */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-primary" />
                Booking Process
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Choose Your Homestay</h4>
                    <p className="text-sm text-muted-foreground">
                      Browse our authentic homestays and select the one that matches your interests
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Contact the Host</h4>
                    <p className="text-sm text-muted-foreground">
                      Reach out directly using the contact information provided below
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Plan Your Visit</h4>
                    <p className="text-sm text-muted-foreground">
                      Discuss dates, activities, meals, and any special requirements
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                    4
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Confirm & Enjoy</h4>
                    <p className="text-sm text-muted-foreground">
                      Finalize arrangements and prepare for an authentic cultural experience
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-primary" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <Phone className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Phone</p>
                    <p className="text-sm text-muted-foreground">+91 9876543210</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <Mail className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-sm text-muted-foreground">homestays@jharkhandtourism.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">WhatsApp</p>
                    <p className="text-sm text-muted-foreground">+91 9876543210</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <p className="text-sm text-muted-foreground">
                  <strong>Office Hours:</strong> Monday to Saturday, 9:00 AM - 6:00 PM IST
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* What's Included */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              What's Typically Included
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-primary/10 flex items-center justify-center">
                  🏠
                </div>
                <h4 className="font-medium mb-1">Accommodation</h4>
                <p className="text-xs text-muted-foreground">Traditional rooms or huts</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-primary/10 flex items-center justify-center">
                  🍛
                </div>
                <h4 className="font-medium mb-1">Local Meals</h4>
                <p className="text-xs text-muted-foreground">Authentic regional cuisine</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-primary/10 flex items-center justify-center">
                  🎭
                </div>
                <h4 className="font-medium mb-1">Cultural Activities</h4>
                <p className="text-xs text-muted-foreground">Traditional programs & crafts</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-primary/10 flex items-center justify-center">
                  🌱
                </div>
                <h4 className="font-medium mb-1">Local Experiences</h4>
                <p className="text-xs text-muted-foreground">Nature walks & farming</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Important Information */}
        <Card>
          <CardHeader>
            <CardTitle>Important Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Booking Timeline
                </h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Book at least 3-7 days in advance</li>
                  <li>• Peak season requires 2+ weeks notice</li>
                  <li>• Instant confirmation not available</li>
                </ul>
              </div>

              <div>
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Group Policies
                </h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Minimum 2 guests required</li>
                  <li>• Group discounts available for 8+ people</li>
                  <li>• Child-friendly accommodations available</li>
                </ul>
              </div>

              <div>
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Location Access
                </h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Transportation assistance available</li>
                  <li>• Some locations require 4WD vehicles</li>
                  <li>• Nearest railway/bus station details provided</li>
                </ul>
              </div>

              <div>
                <h4 className="font-medium mb-2">Payment & Cancellation</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Direct payment to host communities</li>
                  <li>• Flexible cancellation policies</li>
                  <li>• No booking fees or commissions</li>
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t">
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Community-based Tourism</Badge>
                <Badge variant="secondary">Direct Host Contact</Badge>
                <Badge variant="secondary">Authentic Experiences</Badge>
                <Badge variant="secondary">No Hidden Fees</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="text-center mt-8">
          <p className="text-muted-foreground mb-4">
            Ready to experience authentic Jharkhand culture?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="hero">
              <Phone className="mr-2 h-4 w-4" />
              Call Now: +91 9876543210
            </Button>
            <Button size="lg" variant="outline">
              <Mail className="mr-2 h-4 w-4" />
              Send Email
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomestayBooking;