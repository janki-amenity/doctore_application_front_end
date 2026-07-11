const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

interface ApiOptions extends RequestInit {
  data?: any;
}

/**
 * Core API call function
 * All requests will pass through here for central control of headers, error handling, etc.
 */
export async function apiCall<T = any>(endpoint: string, options: ApiOptions = {}): Promise<T> {
  const { data, headers: customHeaders, ...customOptions } = options;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(customHeaders as Record<string, string> || {}),
  };

  // Add Auth Token if needed (can be fetched from localStorage or cookies)
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }

  const config: RequestInit = {
    method: data ? "POST" : "GET",
    body: data ? JSON.stringify(data) : undefined,
    headers,
    ...customOptions,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    let responseData;

    // Check if the response has content before parsing JSON
    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      responseData = await response.json();
    } else {
      responseData = await response.text();
    }

    if (!response.ok) {
      const errorMessage = typeof responseData === 'object' && responseData !== null
        ? (responseData.message || responseData.error || "An error occurred")
        : (responseData || "An error occurred");
      throw new Error(errorMessage);
    }

    return responseData as T;
  } catch (error: any) {
    console.error(`API Call Error (${endpoint}):`, error);
    throw error;
  }
}

// ==========================================
// SPECIFIC API CALLS
// ==========================================

export const authAPI = {
  login: (data: any) => {
    return apiCall("/users/login", {
      method: "POST",
      data,
    });
  },

  register: (data: any) => {
    return apiCall("/users/register", {
      method: "POST",
      data,
    });
  },

  // Add more API calls here in the future
};

export default apiCall;
