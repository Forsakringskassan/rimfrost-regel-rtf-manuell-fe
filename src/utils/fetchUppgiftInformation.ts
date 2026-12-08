import { useProductStore } from "../stores/VAHStore.js";
import { bffFetch, SaknarBehorighetError, SAKNAR_BEHORIGHET_MEDDELANDE } from "./bffFetch";

/**
 * Waits before each new try after a 403, rising, 10 s in all between the tries
 * (the calls themselves come on top) (RTFF-FR-01.6).
 * Right after "Hämta ny uppgift" the rule service has not yet heard of the
 * tilldelning from OUL (over Kafka) and answers 403 until it has; seconds later
 * the same call goes through. A 403 that outlasts these waits is a real one.
 */
export const VANTETIDER_VID_403_MS = [500, 1000, 2000, 3000, 3500] as const;

/** Resolves after `ms`, or as soon as `signal` aborts. */
function vanta(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    if (signal?.aborted) {
      resolve();
      return;
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", avbryt);
      resolve();
    }, ms);
    function avbryt() {
      clearTimeout(timer);
      resolve();
    }
    signal?.addEventListener("abort", avbryt, { once: true });
  });
}

/**
 * GET /api/task/{handlaggningId}. Puts the uppgift in the store, or sets an
 * error.
 *
 * A 403 is tried again per VANTETIDER_VID_403_MS while the caller keeps its
 * loader up; a 401 (no token, or one not accepted) is reported at once, since
 * waiting does not change it.
 *
 * Pass `signal` so the tries stop when the component goes away: the store is
 * the portal's Pinia, and a late answer must not land in the next task's view.
 */
export async function fetchUppgiftInformation(
  handlaggningId: string,
  signal?: AbortSignal,
) {
  const store = useProductStore();

  try {
    let response = await hamta(handlaggningId, signal);
    for (const vantetid of VANTETIDER_VID_403_MS) {
      if (response.status !== 403 || signal?.aborted) {
        break;
      }
      // The refused body is never read; let it go before trying again.
      response.body?.cancel().catch(() => {});
      await vanta(vantetid, signal);
      if (signal?.aborted) {
        return null;
      }
      response = await hamta(handlaggningId, signal);
    }
    if (signal?.aborted) {
      return null;
    }

    const contentType = response.headers.get("content-type");

    if (!response.ok) {
      // Try to get the error message from the response body
      let errorMessage = `HTTP error! status: ${response.status}`;
      try {
        const text = await response.text();
        errorMessage += ` - ${text.substring(0, 200)}`;
      } catch {
        errorMessage += " - Could not read error response";
      }
      throw new Error(errorMessage);
    }

    if (!contentType || !contentType.includes("application/json")) {
      const text = await response.text();
      throw new Error(`Response is not JSON. Got: ${text.substring(0, 100)}`);
    }

    const backendData = await response.json();
    if (signal?.aborted) {
      return null;
    }
    store.setUppgift(backendData);
    console.log("Fetched uppgift information:", backendData);
  } catch (error) {
    // Gone, not failed: nothing on screen is waiting for this answer.
    if (signal?.aborted) {
      return null;
    }
    console.error("Error fetching uppgift information:", error);
    // Clear any uppgift left in the (shared) store, e.g. one fetched with a
    // previous handläggare's token, so it is never shown with this error.
    store.setUppgift(null);
    store.setError(
      error instanceof SaknarBehorighetError
        ? SAKNAR_BEHORIGHET_MEDDELANDE
        : "Kunde inte hämta uppgiftsdata. Försök igen senare.",
    );
    return null;
  }
}

function hamta(handlaggningId: string, signal?: AbortSignal): Promise<Response> {
  return bffFetch(`/api/task/${handlaggningId}`, { method: "GET", signal });
}
