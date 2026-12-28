// Same contract as before: VITE_API_URL is the backend origin,
// "/api" is appended here. Localhost fallback for local development.
export const base = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const createApi = (token) => async (path, method = "GET", body) => {
  const isForm = body instanceof FormData;
  const r = await fetch(base + "/api" + path, {
    method,
    headers: {
      Authorization: "Bearer " + token,
      ...(isForm ? {} : { "Content-Type": "application/json" }),
    },
    body: isForm || body === undefined ? body : JSON.stringify(body),
  });
  if (!r.ok) {
    const e = await r.json().catch(() => ({}));
    throw Object.assign(Error(e.error || "Request failed: " + r.status), { status: r.status });
  }
  return r.status === 204 ? null : r.json();
};
