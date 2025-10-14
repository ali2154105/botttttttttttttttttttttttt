import BotConfigPanel from '../BotConfigPanel';

export default function BotConfigPanelExample() {
  return (
    <BotConfigPanel onSave={(config) => console.log('Config saved:', config)} />
  );
}
