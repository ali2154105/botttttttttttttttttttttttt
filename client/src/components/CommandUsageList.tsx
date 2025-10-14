import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Terminal } from "lucide-react";

interface CommandUsage {
  command: string;
  count: number;
  lastUsed: string;
}

interface CommandUsageListProps {
  commands: CommandUsage[];
}

export default function CommandUsageList({ commands }: CommandUsageListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Terminal className="w-5 h-5" />
          Command Usage
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {commands.map((cmd, index) => (
            <div 
              key={index} 
              className="flex items-center justify-between p-3 rounded-md bg-muted/50 hover-elevate"
              data-testid={`command-item-${index}`}
            >
              <div className="flex items-center gap-3">
                <Badge variant="outline" data-testid={`badge-command-${index}`}>
                  {cmd.command}
                </Badge>
                <span className="text-sm text-muted-foreground">{cmd.lastUsed}</span>
              </div>
              <Badge variant="secondary" data-testid={`badge-count-${index}`}>
                {cmd.count} uses
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
