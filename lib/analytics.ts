/** Optional GA4 events. No-ops when GA isn't configured. */
type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

export type TrackEvent =
  | "booking_click"
  | "directions_click"
  | "social_click"
  | "contact_submit"
  | "barber_profile_view"
  | "phone_click";

export function track(event: TrackEvent, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  const w = window as GtagWindow;
  w.gtag?.("event", event, params);
}
