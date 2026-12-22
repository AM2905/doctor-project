// Calls `onClose` when the click is on the dark background itself.
export function onBackground(onClose) {
  return (event) => {
    if (event.target === event.currentTarget) onClose();
  };
}
