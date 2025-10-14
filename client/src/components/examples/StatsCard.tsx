import StatsCard from '../StatsCard';
import { Users } from 'lucide-react';

export default function StatsCardExample() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <StatsCard 
        title="Total Users" 
        value="1,234" 
        icon={Users}
        trend={{ value: '+12%', isPositive: true }}
      />
    </div>
  );
}
