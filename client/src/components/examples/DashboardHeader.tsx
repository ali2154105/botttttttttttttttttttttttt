import DashboardHeader from '../DashboardHeader';

export default function DashboardHeaderExample() {
  return (
    <DashboardHeader 
      botStatus="online" 
      botName="Discord Game Bot"
      onToggleBot={() => console.log('Toggle bot clicked')}
      onSettings={() => console.log('Settings clicked')}
    />
  );
}
