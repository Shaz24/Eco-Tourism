import { Shield, CheckCircle, Award, Verified } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export interface VerificationBadgeProps {
  type: "guide" | "homestay" | "product" | "community";
  level: "bronze" | "silver" | "gold" | "platinum";
  verified: boolean;
  score?: number;
}

const VerificationBadge = ({ type, level, verified, score }: VerificationBadgeProps) => {
  const getIcon = () => {
    switch (type) {
      case "guide":
        return <Shield className="h-3 w-3" />;
      case "homestay":
        return <CheckCircle className="h-3 w-3" />;
      case "product":
        return <Award className="h-3 w-3" />;
      case "community":
        return <Verified className="h-3 w-3" />;
      default:
        return <Shield className="h-3 w-3" />;
    }
  };

  const getLevelColor = () => {
    switch (level) {
      case "bronze":
        return "bg-amber-600";
      case "silver":
        return "bg-gray-400";
      case "gold":
        return "bg-yellow-500";
      case "platinum":
        return "bg-purple-600";
      default:
        return "bg-primary";
    }
  };

  const getTooltipText = () => {
    const typeText = type.charAt(0).toUpperCase() + type.slice(1);
    const levelText = level.charAt(0).toUpperCase() + level.slice(1);
    return `${typeText} - ${levelText} Verification${score ? ` (${score}% Trust Score)` : ""}`;
  };

  if (!verified) return null;

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger>
          <Badge 
            variant="secondary" 
            className={`${getLevelColor()} text-white hover:opacity-90 transition-opacity`}
          >
            {getIcon()}
            <span className="ml-1 text-xs font-medium">
              {level.toUpperCase()}
            </span>
          </Badge>
        </TooltipTrigger>
        <TooltipContent>
          <p>{getTooltipText()}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default VerificationBadge;