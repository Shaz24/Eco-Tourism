import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Users, DollarSign, TrendingUp, Heart } from "lucide-react";

export interface RevenueData {
  artisan: number;
  community: number;
  platform: number;
  conservation: number;
  totalRevenue: number;
  beneficiaries: number;
  projects: number;
}

const RevenueSharing = ({ 
  artisan, 
  community, 
  platform, 
  conservation, 
  totalRevenue, 
  beneficiaries, 
  projects 
}: RevenueData) => {
  const data = [
    { name: "Artisan", value: artisan, color: "#10B981" },
    { name: "Community", value: community, color: "#3B82F6" },
    { name: "Platform", value: platform, color: "#8B5CF6" },
    { name: "Conservation", value: conservation, color: "#F59E0B" },
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Heart className="h-5 w-5 text-red-500" />
          Transparent Revenue Sharing
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Every purchase directly supports artisans and their communities
        </p>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Revenue Distribution Chart */}
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={({ name, value }) => `${name} ${value}%`}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Detailed Breakdown */}
        <div className="space-y-4">
          {data.map((item) => (
            <div key={item.name} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium">{item.name}</span>
                <span className="text-sm">{item.value}%</span>
              </div>
              <Progress value={item.value} className="h-2" />
              <div className="text-xs text-muted-foreground">
                {item.name === "Artisan" && "Direct payment to craftsperson"}
                {item.name === "Community" && "Local development projects"}
                {item.name === "Platform" && "Technology & operations"}
                {item.name === "Conservation" && "Cultural preservation fund"}
              </div>
            </div>
          ))}
        </div>

        {/* Impact Metrics */}
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <DollarSign className="h-4 w-4 text-green-600" />
            </div>
            <div className="text-lg font-bold text-green-600">
              {formatCurrency(totalRevenue)}
            </div>
            <div className="text-xs text-muted-foreground">Total Distributed</div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Users className="h-4 w-4 text-blue-600" />
            </div>
            <div className="text-lg font-bold text-blue-600">{beneficiaries}</div>
            <div className="text-xs text-muted-foreground">Beneficiaries</div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="h-4 w-4 text-purple-600" />
            </div>
            <div className="text-lg font-bold text-purple-600">{projects}</div>
            <div className="text-xs text-muted-foreground">Active Projects</div>
          </div>
        </div>

        {/* Transparency Note */}
        <div className="p-3 bg-muted/50 rounded-lg">
          <div className="text-sm font-medium mb-1">Transparency Commitment</div>
          <div className="text-xs text-muted-foreground">
            All revenue sharing is tracked on blockchain and updated monthly. 
            View detailed transaction history and community impact reports.
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default RevenueSharing;