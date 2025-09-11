import { Star, Shield, Hash, Clock, CheckCircle, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  timestamp: string;
  blockchainHash: string;
  verified: boolean;
  helpfulVotes: number;
  flagged: boolean;
}

export interface ReviewSystemProps {
  reviews: Review[];
  averageRating: number;
  totalReviews: number;
  ratingDistribution: number[];
  immutableCount: number;
}

const ImmutableReviews = ({ 
  reviews, 
  averageRating, 
  totalReviews, 
  ratingDistribution, 
  immutableCount 
}: ReviewSystemProps) => {
  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const truncateHash = (hash: string) => {
    return `${hash.substring(0, 6)}...${hash.substring(hash.length - 6)}`;
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <div className="space-y-6">
      {/* Review Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-green-600" />
            Immutable Review System
          </CardTitle>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="flex">{renderStars(Math.round(averageRating))}</div>
              <span className="text-lg font-bold">{averageRating.toFixed(1)}</span>
              <span className="text-muted-foreground">({totalReviews} reviews)</span>
            </div>
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              <Hash className="h-3 w-3 mr-1" />
              {immutableCount} Blockchain Verified
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="space-y-3">
            {ratingDistribution.map((count, index) => (
              <div key={index} className="flex items-center gap-3">
                <span className="text-sm w-8">{5 - index}★</span>
                <Progress value={(count / totalReviews) * 100} className="flex-1 h-2" />
                <span className="text-sm text-muted-foreground w-8">{count}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Individual Reviews */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <Card key={review.id} className={`${review.verified ? 'border-green-200 bg-green-50/30' : ''}`}>
            <CardContent className="p-4">
              <div className="space-y-3">
                {/* Review Header */}
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{review.userName}</span>
                      {review.verified && (
                        <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                      {review.flagged && (
                        <Badge variant="outline" className="bg-red-100 text-red-800 border-red-200">
                          <AlertTriangle className="h-3 w-3 mr-1" />
                          Flagged
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex">{renderStars(review.rating)}</div>
                      <span className="text-sm text-muted-foreground">
                        <Clock className="h-3 w-3 inline mr-1" />
                        {formatDate(review.timestamp)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Review Content */}
                <p className="text-sm leading-relaxed">{review.comment}</p>

                {/* Blockchain Verification */}
                {review.verified && (
                  <div className="p-2 bg-gradient-to-r from-green-50 to-blue-50 rounded border border-green-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Hash className="h-3 w-3 text-green-600" />
                        <span className="text-xs font-medium text-green-700">
                          Blockchain Verified
                        </span>
                        <code className="text-xs bg-white px-1 py-0.5 rounded border">
                          {truncateHash(review.blockchainHash)}
                        </code>
                      </div>
                      <Button variant="ghost" size="sm" className="text-xs h-6">
                        Verify
                      </Button>
                    </div>
                  </div>
                )}

                {/* Review Actions */}
                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" className="text-xs">
                      👍 Helpful ({review.helpfulVotes})
                    </Button>
                    <Button variant="ghost" size="sm" className="text-xs">
                      Reply
                    </Button>
                  </div>
                  <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">
                    🚩 Report
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Review System Info */}
      <Card className="bg-gradient-to-r from-primary/5 to-cultural/5 border-primary/20">
        <CardContent className="p-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              <span className="font-medium text-primary">Immutable Review Technology</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Our reviews are secured using blockchain technology, ensuring they cannot be altered or deleted once submitted. 
              Verified reviews are permanently recorded on the distributed ledger, providing complete transparency and trust.
            </p>
            <div className="flex gap-2 pt-2">
              <Button variant="outline" size="sm" className="text-xs">
                Learn More
              </Button>
              <Button variant="outline" size="sm" className="text-xs">
                View Blockchain Explorer
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ImmutableReviews;