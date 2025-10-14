import { z } from "zod";

export const gameSchema = z.object({
  label: z.string(),
  value: z.string(),
  role: z.string(),
  emoji: z.string(),
});

export type Game = z.infer<typeof gameSchema>;

export const defaultGames: Game[] = [
  { label: 'Among Us', value: 'amongus', role: 'Among Us', emoji: '🛸' },
  { label: 'Call of Duty', value: 'cod', role: 'Call of Duty', emoji: '🔫' },
  { label: 'Overwatch', value: 'overwatch', role: 'Overwatch', emoji: '⚔️' },
  { label: 'PUBG', value: 'pubg', role: 'PUBG', emoji: '🏹' },
  { label: 'Minecraft', value: 'minecraft', role: 'Minecraft', emoji: '⛏️' },
  { label: 'Battlefield', value: 'battlefield', role: 'Battlefield', emoji: '💣' },
  { label: 'Valorant', value: 'valorant', role: 'Valorant', emoji: '🧠' },
  { label: 'Left 4 Dead', value: 'l4d', role: 'Left 4 Dead', emoji: '🧟' },
  { label: 'Rocket League', value: 'rocket', role: 'Rocket League', emoji: '🚗' },
  { label: 'Fortnite', value: 'fortnite', role: 'Fortnite', emoji: '🏰' },
];
