import AddGameDialog from '../AddGameDialog';

export default function AddGameDialogExample() {
  return (
    <AddGameDialog onAdd={(game) => console.log('Game added:', game)} />
  );
}
