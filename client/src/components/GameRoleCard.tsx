import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trash2, Edit } from "lucide-react";

interface GameRoleCardProps {
  emoji: string;
  gameName: string;
  roleName: string;
  userCount: number;
  onEdit?: () => void;
  onDelete?: () => void;
}

export default function GameRoleCard({ 
  emoji, 
  gameName, 
  roleName, 
  userCount,
  onEdit,
  onDelete 
}: GameRoleCardProps) {
  return (
    <Card className="hover-elevate">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <span className="text-2xl">{emoji}</span>
          <span data-testid="text-game-name">{gameName}</span>
        </CardTitle>
        <div className="flex items-center gap-1">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onEdit}
            data-testid="button-edit-game"
          >
            <Edit className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={onDelete}
            data-testid="button-delete-game"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Role Name</p>
            <Badge variant="secondary" className="mt-1" data-testid="badge-role-name">
              {roleName}
            </Badge>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Users</p>
            <p className="text-2xl font-bold mt-1" data-testid="text-user-count">{userCount}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
