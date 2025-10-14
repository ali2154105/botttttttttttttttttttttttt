import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Power, Settings } from "lucide-react";

interface DashboardHeaderProps {
  botStatus: 'online' | 'offline';
  botName: string;
  onToggleBot?: () => void;
  onSettings?: () => void;
}

export default function DashboardHeader({ 
  botStatus, 
  botName, 
  onToggleBot,
  onSettings 
}: DashboardHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 p-6 border-b">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xl font-bold">
          DB
        </div>
        <div>
          <h1 className="text-2xl font-bold" data-testid="text-bot-name">{botName}</h1>
          <div className="flex items-center gap-2 mt-1">
            <div className={`w-2 h-2 rounded-full ${botStatus === 'online' ? 'bg-chart-2' : 'bg-status-offline'}`} />
            <span className="text-sm text-muted-foreground capitalize" data-testid="text-bot-status">
              {botStatus}
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button 
          variant="outline" 
          size="icon"
          onClick={onSettings}
          data-testid="button-settings"
        >
          <Settings className="w-4 h-4" />
        </Button>
        <Button 
          variant={botStatus === 'online' ? 'destructive' : 'default'}
          onClick={onToggleBot}
          data-testid="button-toggle-bot"
        >
          <Power className="w-4 h-4 mr-2" />
          {botStatus === 'online' ? 'Stop Bot' : 'Start Bot'}
        </Button>
      </div>
    </div>
  );
}
