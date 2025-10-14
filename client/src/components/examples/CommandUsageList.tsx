import CommandUsageList from '../CommandUsageList';

export default function CommandUsageListExample() {
  const commands = [
    { command: '/games', count: 1234, lastUsed: '2 minutes ago' },
    { command: '!games', count: 856, lastUsed: '5 minutes ago' },
  ];

  return <CommandUsageList commands={commands} />;
}
