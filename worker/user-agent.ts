// The Workers runtime sends no User-Agent on subrequests, and the Tuturuuu API
// rejects requests without one, so outgoing fetches get a default identity.
// vinext installs its fetch cache by assigning globalThis.fetch, so the
// property is an accessor: whatever fetch is installed is wrapped on read.
const USER_AGENT = "Mozilla/5.0 (compatible; RichfieldWorker/1.0; +https://richfieldgroup.com.vn)";

const runtimeFetch: typeof fetch = globalThis.fetch;
let installedFetch: typeof fetch = runtimeFetch;

// vinext's fetch cache sends network requests through the fetch stored under
// this symbol; pinning it to the runtime fetch keeps the wrapper out of that
// path whichever module loads first.
const ORIGINAL_FETCH = Symbol.for("vinext.fetchCache.originalFetch");
(globalThis as Record<symbol, unknown>)[ORIGINAL_FETCH] ??= runtimeFetch;

function fetchWithUserAgent(
  this: unknown,
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<Response> {
  const headers = new Headers(
    init?.headers !== undefined
      ? init.headers
      : input instanceof Request
        ? input.headers
        : undefined,
  );
  if (headers.has("user-agent")) return installedFetch.call(this, input, init);
  headers.set("user-agent", USER_AGENT);
  return installedFetch.call(this, input, { ...init, headers });
}

Object.defineProperty(globalThis, "fetch", {
  configurable: true,
  enumerable: true,
  get: () => fetchWithUserAgent,
  set: (next: typeof fetch) => {
    if (next !== fetchWithUserAgent) installedFetch = next;
  },
});

export {};
