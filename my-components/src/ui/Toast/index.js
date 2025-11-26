let listeners = [];

export function showToast(message, type = "info") {
  listeners.forEach((cb) => cb({ message, type }));
}

export function listenToToast(cb) {
  listeners.push(cb);
  return () => {
    listeners = listeners.filter((fn) => fn !== cb);
  };
}
