import { Progress } from "@/components/ui/progress";
import { Star, Users, Calendar, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export interface TrustScoreProps {
  overall: number;
  reviews: number;
  bookings: number;
  verification: number;
  totalReviews: number;
  totalBookings: number;
  joinedDate: string;
}

const TrustScore = ({ 
  overall, 
  reviews, 
  bookings, 
  verification, 
  totalReviews, 
  totalBookings, 
  joinedDate 
}: TrustScoreProps) => {
  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600";
    if (score >= 75) return "text-blue-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreText = (score: number) => {
    if (score >= 90) return "Excellent";
    if (score >= 75) return "Very Good";
    if (score >= 60) return "Good";
    return "Needs Improvement";
  };

  return (
    <Card className="w-full">
      <CardContent className="p-4 space-y-4">
        {/* Overall Trust Score */}
        <div className="text-center space-y-2">
          <div className={`text-3xl font-bold ${getScoreColor(overall)}`}>
            {overall}%
          </div>
          <div className="text-sm text-muted-foreground">
            Trust Score - {getScoreText(overall)}
          </div>
          <Progress value={overall} className="h-2" />
        </div>

        {/* Detailed Metrics */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-yellow-500" />
              <span className="text-sm">Reviews</span>
            </div>
            <div className="flex items-center gap-2">
              <Progress value={reviews} className="w-16 h-2" />
              <span className="text-sm font-medium">{reviews}%</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-blue-500" />
              <span className="text-sm">Bookings</span>
            </div>
            <div className="flex items-center gap-2">
              <Progress value={bookings} className="w-16 h-2" />
              <span className="text-sm font-medium">{bookings}%</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-green-500" />
              <span className="text-sm">Verification</span>
            </div>
            <div className="flex items-center gap-2">
              <Progress value={verification} className="w-16 h-2" />
              <span className="text-sm font-medium">{verification}%</span>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="pt-2 border-t border-border text-xs text-muted-foreground space-y-1">
          <div className="flex justify-between">
            <span>Total Reviews:</span>
            <span className="font-medium">{totalReviews}</span>
          </div>
          <div className="flex justify-between">
            <span>Total Bookings:</span>
            <span className="font-medium">{totalBookings}</span>
          </div>
          <div className="flex justify-between">
            <span>Member Since:</span>
            <span className="font-medium">{joinedDate}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TrustScore;