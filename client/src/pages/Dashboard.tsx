import { useState } from "react";
import DashboardHeader from "@/components/DashboardHeader";
import StatsCard from "@/components/StatsCard";
import GameRoleCard from "@/components/GameRoleCard";
import BotConfigPanel from "@/components/BotConfigPanel";
import CommandUsageList from "@/components/CommandUsageList";
import AddGameDialog from "@/components/AddGameDialog";
import ThemeToggle from "@/components/ThemeToggle";
import { Users, Gamepad2, MessageSquare, TrendingUp } from "lucide-react";
import gamingImage from "@assets/stock_images/gaming_setup_with_co_74b3727f.jpg";

export default function Dashboard() {
  const [botStatus, setBotStatus] = useState<'online' | 'offline'>('online');

  const games = [
    { emoji: '🛸', gameName: 'Among Us', roleName: 'Among Us', userCount: 145 },
    { emoji: '🔫', gameName: 'Call of Duty', roleName: 'Call of Duty', userCount: 289 },
    { emoji: '⚔️', gameName: 'Overwatch', roleName: 'Overwatch', userCount: 178 },
    { emoji: '🏹', gameName: 'PUBG', roleName: 'PUBG', userCount: 234 },
    { emoji: '⛏️', gameName: 'Minecraft', roleName: 'Minecraft', userCount: 412 },
    { emoji: '💣', gameName: 'Battlefield', roleName: 'Battlefield', userCount: 156 },
    { emoji: '🧠', gameName: 'Valorant', roleName: 'Valorant', userCount: 301 },
    { emoji: '🧟', gameName: 'Left 4 Dead', roleName: 'Left 4 Dead', userCount: 89 },
    { emoji: '🚗', gameName: 'Rocket League', roleName: 'Rocket League', userCount: 267 },
    { emoji: '🏰', gameName: 'Fortnite', roleName: 'Fortnite', userCount: 523 },
  ];

  const commands = [
    { command: '/games', count: 1234, lastUsed: '2 minutes ago' },
    { command: '!games', count: 856, lastUsed: '5 minutes ago' },
  ];

  const totalUsers = games.reduce((sum, game) => sum + game.userCount, 0);

  return (
    <div className="min-h-screen bg-background">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={gamingImage} 
          alt="Gaming setup" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-24 relative z-10">
        <div className="bg-card rounded-lg border shadow-lg overflow-hidden mb-6">
          <DashboardHeader 
            botStatus={botStatus}
            botName="Discord Game Bot"
            onToggleBot={() => setBotStatus(prev => prev === 'online' ? 'offline' : 'online')}
            onSettings={() => console.log('Settings clicked')}
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-6">
          <StatsCard 
            title="Total Users" 
            value={totalUsers.toLocaleString()} 
            icon={Users}
            trend={{ value: '+12%', isPositive: true }}
          />
          <StatsCard 
            title="Active Games" 
            value={games.length} 
            icon={Gamepad2}
          />
          <StatsCard 
            title="Commands Used" 
            value="2,090" 
            icon={MessageSquare}
            trend={{ value: '+8%', isPositive: true }}
          />
          <StatsCard 
            title="Uptime" 
            value="99.9%" 
            icon={TrendingUp}
            trend={{ value: '+0.1%', isPositive: true }}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3 mb-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Game Roles</h2>
              <AddGameDialog onAdd={(game) => console.log('Game added:', game)} />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {games.map((game, index) => (
                <GameRoleCard
                  key={index}
                  {...game}
                  onEdit={() => console.log('Edit game:', game.gameName)}
                  onDelete={() => console.log('Delete game:', game.gameName)}
                />
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <BotConfigPanel onSave={(config) => console.log('Config saved:', config)} />
            <CommandUsageList commands={commands} />
          </div>
        </div>
      </div>
    </div>
  );
}
