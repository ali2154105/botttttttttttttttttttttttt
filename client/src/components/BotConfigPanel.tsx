import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Key, Shield } from "lucide-react";
import { useState } from "react";

interface BotConfigPanelProps {
  onSave?: (config: { token: string; clientId: string }) => void;
}

export default function BotConfigPanel({ onSave }: BotConfigPanelProps) {
  const [token, setToken] = useState('');
  const [clientId, setClientId] = useState('');

  const handleSave = () => {
    onSave?.({ token, clientId });
    console.log('Config saved:', { token: '***', clientId });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="w-5 h-5" />
          Bot Configuration
        </CardTitle>
        <CardDescription>
          Configure your Discord bot credentials to get started
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="bot-token">Bot Token</Label>
          <div className="relative">
            <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              id="bot-token"
              type="password"
              placeholder="Enter your Discord bot token"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              className="pl-10"
              data-testid="input-bot-token"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="client-id">Client ID</Label>
          <Input
            id="client-id"
            type="text"
            placeholder="Enter your bot's client ID"
            value={clientId}
            onChange={(e) => setClientId(e.target.value)}
            data-testid="input-client-id"
          />
        </div>
        <Button 
          onClick={handleSave} 
          className="w-full"
          data-testid="button-save-config"
        >
          Save Configuration
        </Button>
      </CardContent>
    </Card>
  );
}
