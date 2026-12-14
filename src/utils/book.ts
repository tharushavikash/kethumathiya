/** Dispatches a prefill request to the booking form and scrolls it into view. */
export function openBooking(eventType?: string) {
  window.dispatchEvent(new CustomEvent("keth:book", { detail: { eventType } }));
  const el = document.getElementById("contact");
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export const BOOK_EVENT = "keth:book";
