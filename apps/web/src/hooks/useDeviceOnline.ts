import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void): () => void {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);
  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
}

function readOnline(): boolean {
  return typeof navigator === "undefined" ? true : navigator.onLine;
}

/**
 * Whether this device has a network connection. `false` is reliable (Wi-Fi off, cable out);
 * `true` only means some network is up, not that the internet is reachable.
 */
export function useDeviceOnline(): boolean {
  return useSyncExternalStore(subscribe, readOnline, () => true);
}
