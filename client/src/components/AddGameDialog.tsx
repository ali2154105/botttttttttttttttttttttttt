import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";

interface AddGameDialogProps {
  onAdd?: (game: { emoji: string; gameName: string; roleName: string }) => void;
}

export default function AddGameDialog({ onAdd }: AddGameDialogProps) {
  const [open, setOpen] = useState(false);
  const [emoji, setEmoji] = useState('');
  const [gameName, setGameName] = useState('');
  const [roleName, setRoleName] = useState('');

  const handleAdd = () => {
    onAdd?.({ emoji, gameName, roleName });
    console.log('Game added:', { emoji, gameName, roleName });
    setEmoji('');
    setGameName('');
    setRoleName('');
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button data-testid="button-add-game">
          <Plus className="w-4 h-4 mr-2" />
          Add Game
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Game</DialogTitle>
          <DialogDescription>
            Add a new game role to your Discord server
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="emoji">Emoji</Label>
            <Input
              id="emoji"
              placeholder="🎮"
              value={emoji}
              onChange={(e) => setEmoji(e.target.value)}
              data-testid="input-emoji"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="game-name">Game Name</Label>
            <Input
              id="game-name"
              placeholder="e.g., Fortnite"
              value={gameName}
              onChange={(e) => setGameName(e.target.value)}
              data-testid="input-game-name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="role-name">Role Name</Label>
            <Input
              id="role-name"
              placeholder="e.g., Fortnite Player"
              value={roleName}
              onChange={(e) => setRoleName(e.target.value)}
              data-testid="input-role-name"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleAdd} data-testid="button-confirm-add">
            Add Game
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
