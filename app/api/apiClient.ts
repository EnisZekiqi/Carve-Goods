const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5454/";
import { useToast } from "../hooks/useToast";


export async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
    
  };

  try {
    const response = await fetch(`${BASE_URL}${path}`, { ...options, headers,credentials: "include" });

    // Handle HTTP Error Statuses Defensively
    if (!response.ok) {
      const status = response.status;

      if (status === 401) {
          throw new Error("Unauthorized access. Please log in and try again.");
      } else if (status === 429) {
        throw new Error("Too many requests. Please try again later.");
      } else if (status === 404) {
         throw new Error("Resource not found. Please check the URL or try again later.");
      } else if (status === 500) {
         throw new Error("Internal server error. Please try again later.");
      }

      // CRITICAL: Throw the error so calling hooks know the operation failed!
      throw new Error(`HTTP_ERROR_${status}`);
    }

    // Happy Path: Parse and return type-safe JSON data
    return await response.json() as T;

  } catch (error) {
    // This catches hard network failures (e.g., internet dropped out entirely)
    if (error instanceof TypeError && error.message === "Failed to fetch") {
       throw new Error("Network error: Unable to reach the server. Please check your internet connection.");
    }
    // Re-throw so the UI mutation layer can catch it
    throw error; 
  }
}
