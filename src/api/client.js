// One place that knows where the data comes from.
// The store has no backend of its own: it reads the public DummyJSON API.
const BASE_URL = "https://dummyjson.com";

// Thrown when the server answers with an error status.
// `message` is the server's own text (may be empty), `status` the HTTP code.
export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export const request = async (path, options) => {
  const res = await fetch(`${BASE_URL}${path}`, options);
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(data?.message || "", res.status);
  return data;
};

export const post = (path, body) =>
  request(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
