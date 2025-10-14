import GameRoleCard from '../GameRoleCard';

export default function GameRoleCardExample() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <GameRoleCard 
        emoji="🛸"
        gameName="Among Us"
        roleName="Among Us"
        userCount={145}
        onEdit={() => console.log('Edit clicked')}
        onDelete={() => console.log('Delete clicked')}
      />
      <GameRoleCard 
        emoji="🔫"
        gameName="Call of Duty"
        roleName="Call of Duty"
        userCount={289}
        onEdit={() => console.log('Edit clicked')}
        onDelete={() => console.log('Delete clicked')}
      />
    </div>
  );
}
