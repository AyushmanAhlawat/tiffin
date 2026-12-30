const WAIT_MS = 1000;

export function wait() {
  return new Promise((resolve) => setTimeout(resolve, WAIT_MS));
}
