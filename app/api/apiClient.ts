const BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5454"
).replace(/\/+$/, "");

const REFRESH_PATH = "/api/pending_user/refresh";

function apiUrl(path: string) {
  return `${BASE_URL}/${path.replace(/^\/+/, "")}`;
}

let refreshInFlight: Promise<boolean> | null = null;

async function refreshSession(): Promise<boolean> {
  if (!refreshInFlight) {
    refreshInFlight = fetch(apiUrl(REFRESH_PATH), {
      method: "POST",
      credentials: "include",
    })
      .then((response) => response.ok)
      .catch(() => false)
      .finally(() => {
        refreshInFlight = null;
      });
  }

  return refreshInFlight;
}

async function parseResponse<T>(response: Response): Promise<T> {
  if (response.status === 204) {
    return undefined as T;
  }

  const body = await response.text();

  if (!body) {
    return undefined as T;
  }

  if (response.headers.get("content-type")?.includes("application/json")) {
    return JSON.parse(body) as T;
  }

  return body as T;
}

export async function request<T>(
  path: string,
  options: RequestInit = {},
  alreadyRetried: boolean = false
): Promise<T> {
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  // Remove query string for path comparison
  const cleanPath = `/${path.split("?")[0].replace(/^\/+|\/+$/g, "")}`;


  try {
const response = await fetch(apiUrl(path), {
  ...options,
  headers,
  credentials: "include",
});
    if (response.ok) {
      return parseResponse<T>(response);
    }

    const status = response.status;

    if (status === 401 && !alreadyRetried && cleanPath !== REFRESH_PATH) {
      const refreshed = await refreshSession();

      if (refreshed) {
        return request<T>(path, options, true);
      }

      throw new Error("SESSION_EXPIRED");
    }

    if (status === 429) {
      throw new Error("Too many requests. Please try again later.");
    }

    if (status === 404) {
      throw new Error("Resource not found. Please check the URL or try again later.");
    }

    if (status === 500) {
      throw new Error("Internal server error. Please try again later.");
    }

    throw new Error(`HTTP_ERROR_${status}`);

  } catch (error) {
    // This catches hard network failures (e.g., internet dropped out entirely)
    if (error instanceof TypeError && error.message === "Failed to fetch") {
      throw new Error("Network error: Unable to reach the server. Please check your internet connection.");
    }
    // Re-throw so the UI mutation layer can catch it
    throw error;
  }
}
