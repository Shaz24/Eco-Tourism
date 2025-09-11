import { Award, FileCheck, Hash, Clock, User } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface CertificateProps {
  id: string;
  type: "authenticity" | "quality" | "origin" | "artisan";
  title: string;
  issuer: string;
  issueDate: string;
  validUntil?: string;
  blockchainHash: string;
  artisanName?: string;
  artisanId?: string;
}

const CertificateDisplay = ({ 
  id, 
  type, 
  title, 
  issuer, 
  issueDate, 
  validUntil, 
  blockchainHash, 
  artisanName, 
  artisanId 
}: CertificateProps) => {
  const getTypeIcon = () => {
    switch (type) {
      case "authenticity":
        return <Award className="h-5 w-5 text-green-600" />;
      case "quality":
        return <FileCheck className="h-5 w-5 text-blue-600" />;
      case "origin":
        return <Hash className="h-5 w-5 text-purple-600" />;
      case "artisan":
        return <User className="h-5 w-5 text-orange-600" />;
      default:
        return <Award className="h-5 w-5" />;
    }
  };

  const getTypeColor = () => {
    switch (type) {
      case "authenticity":
        return "bg-green-100 text-green-800 border-green-200";
      case "quality":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "origin":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "artisan":
        return "bg-orange-100 text-orange-800 border-orange-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const truncateHash = (hash: string) => {
    return `${hash.substring(0, 8)}...${hash.substring(hash.length - 8)}`;
  };

  return (
    <Card className="w-full border-2 border-dashed border-primary/20 bg-gradient-to-br from-background to-muted/30">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {getTypeIcon()}
            <CardTitle className="text-lg">{title}</CardTitle>
          </div>
          <Badge variant="outline" className={getTypeColor()}>
            {type.toUpperCase()}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Certificate Details */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Certificate ID:</span>
            <div className="font-mono font-medium">{id}</div>
          </div>
          <div>
            <span className="text-muted-foreground">Issued By:</span>
            <div className="font-medium">{issuer}</div>
          </div>
          <div>
            <span className="text-muted-foreground">Issue Date:</span>
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {issueDate}
            </div>
          </div>
          {validUntil && (
            <div>
              <span className="text-muted-foreground">Valid Until:</span>
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {validUntil}
              </div>
            </div>
          )}
        </div>

        {/* Artisan Information */}
        {artisanName && (
          <div className="p-3 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Certified Artisan</span>
            </div>
            <div className="font-medium">{artisanName}</div>
            {artisanId && (
              <div className="text-xs text-muted-foreground font-mono">ID: {artisanId}</div>
            )}
          </div>
        )}

        {/* Blockchain Verification */}
        <div className="p-3 bg-gradient-to-r from-primary/5 to-cultural/5 rounded-lg border border-primary/10">
          <div className="flex items-center gap-2 mb-2">
            <Hash className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Blockchain Verified</span>
          </div>
          <div className="text-xs text-muted-foreground mb-2">
            This certificate is secured on an immutable blockchain ledger
          </div>
          <div className="flex items-center justify-between">
            <code className="text-xs bg-background px-2 py-1 rounded border">
              {truncateHash(blockchainHash)}
            </code>
            <Button variant="outline" size="sm" className="text-xs">
              Verify on Chain
            </Button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button variant="outline" size="sm" className="flex-1">
            <FileCheck className="h-3 w-3 mr-2" />
            Download Certificate
          </Button>
          <Button variant="outline" size="sm" className="flex-1">
            <Hash className="h-3 w-3 mr-2" />
            View Blockchain
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default CertificateDisplay;