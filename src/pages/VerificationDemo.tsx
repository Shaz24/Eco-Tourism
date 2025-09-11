import Header from "@/components/Header";
import VerificationBadge from "@/components/VerificationBadge";
import TrustScore from "@/components/TrustScore";
import CertificateDisplay from "@/components/CertificateDisplay";
import RevenueSharing from "@/components/RevenueSharing";
import ImmutableReviews from "@/components/ImmutableReviews";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const VerificationDemo = () => {
  // Sample data for demonstration
  const sampleTrustScore = {
    overall: 92,
    reviews: 95,
    bookings: 88,
    verification: 100,
    totalReviews: 247,
    totalBookings: 156,
    joinedDate: "March 2023"
  };

  const sampleCertificate = {
    id: "CERT-2024-001",
    type: "authenticity" as const,
    title: "Authentic Santhali Handicraft",
    issuer: "Jharkhand Cultural Heritage Board",
    issueDate: "2024-01-15",
    validUntil: "2025-01-15",
    blockchainHash: "0x1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z7a8b9c0d",
    artisanName: "Suman Soren",
    artisanId: "ART-STL-001"
  };

  const sampleRevenueData = {
    artisan: 60,
    community: 25,
    platform: 10,
    conservation: 5,
    totalRevenue: 125000,
    beneficiaries: 48,
    projects: 12
  };

  const sampleReviews = [
    {
      id: "rev-001",
      userId: "user-123",
      userName: "Priya Sharma",
      rating: 5,
      comment: "Absolutely beautiful handicraft! The quality and attention to detail is remarkable. You can truly feel the cultural heritage in every piece.",
      timestamp: "2024-01-10T10:30:00Z",
      blockchainHash: "0xa1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6",
      verified: true,
      helpfulVotes: 12,
      flagged: false
    },
    {
      id: "rev-002", 
      userId: "user-456",
      userName: "Rajesh Kumar",
      rating: 4,
      comment: "Great experience with the homestay. The family was very welcoming and the traditional food was delicious. Highly recommend!",
      timestamp: "2024-01-08T15:45:00Z",
      blockchainHash: "0xb2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a1",
      verified: true,
      helpfulVotes: 8,
      flagged: false
    },
    {
      id: "rev-003",
      userId: "user-789", 
      userName: "Maria Garcia",
      rating: 5,
      comment: "The guide was incredibly knowledgeable about tribal customs and history. A truly educational and respectful experience.",
      timestamp: "2024-01-05T09:20:00Z",
      blockchainHash: "0xc3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6a1b2",
      verified: true,
      helpfulVotes: 15,
      flagged: false
    }
  ];

  const reviewSystemData = {
    reviews: sampleReviews,
    averageRating: 4.7,
    totalReviews: 247,
    ratingDistribution: [189, 41, 12, 3, 2], // 5★, 4★, 3★, 2★, 1★
    immutableCount: 234
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">
            Verification System Demo
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Experience our comprehensive trust and verification system that ensures authenticity, 
            transparency, and community empowerment in Jharkhand tourism.
          </p>
        </div>

        {/* Verification Badges */}
        <Card>
          <CardHeader>
            <CardTitle>Verification Badges</CardTitle>
            <p className="text-sm text-muted-foreground">
              Different types of verification badges for guides, homestays, products, and community initiatives.
            </p>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <VerificationBadge type="guide" level="gold" verified={true} score={95} />
              <VerificationBadge type="homestay" level="silver" verified={true} score={88} />
              <VerificationBadge type="product" level="platinum" verified={true} score={98} />
              <VerificationBadge type="community" level="bronze" verified={true} score={76} />
            </div>
          </CardContent>
        </Card>

        {/* Trust Score and Certificate Side by Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-4">Trust Score System</h2>
            <TrustScore {...sampleTrustScore} />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-4">Authenticity Certificate</h2>
            <CertificateDisplay {...sampleCertificate} />
          </div>
        </div>

        {/* Revenue Sharing */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Transparent Revenue Sharing</h2>
          <div className="max-w-2xl">
            <RevenueSharing {...sampleRevenueData} />
          </div>
        </div>

        {/* Immutable Reviews */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Immutable Review System</h2>
          <ImmutableReviews {...reviewSystemData} />
        </div>
      </main>
    </div>
  );
};

export default VerificationDemo;