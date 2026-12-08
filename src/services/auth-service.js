import { apiClient } from "@/lib/api-client";

function assertApiBaseUrl() {
  if (!apiClient.defaults.baseURL) {
    throw new Error("VITE_API_BASE_URL is not configured.");
  }
}

export async function loginWithEmail(credentials) {
  assertApiBaseUrl();
  const { data } = await apiClient.post(
    "/api/auth/sign-in/email",
    credentials,
    { withCredentials: true },
  );

  if (typeof data?.token !== "string" || !data.token) {
    throw new Error("Login response did not include an auth token.");
  }

  localStorage.setItem("auth_token", data.token);
  return data;
}

export async function registerWithEmail(account) {
  assertApiBaseUrl();
  const { data } = await apiClient.post("/api/auth/sign-up/email", account, {
    withCredentials: true,
  });
  return data;
}

export async function fetchCurrentProfile() {
  assertApiBaseUrl();
  const { data } = await apiClient.get("/api/me", { withCredentials: true });
  return data;
}

export async function logoutWithEmail() {
  assertApiBaseUrl();
  try {
    const { data } = await apiClient.post("/api/auth/sign-out", null, {
      withCredentials: true,
    });
    return data;
  } finally {
    localStorage.removeItem("auth_token");
  }
}

export function getAuthErrorMessage(error, fallbackMessage) {
  const apiMessage =
    error?.response?.data?.message ?? error?.response?.data?.error;
  if (typeof apiMessage === "string" && apiMessage.trim()) {
    return apiMessage;
  }

  if (error?.message === "VITE_API_BASE_URL is not configured.") {
    return error.message;
  }

  if (error?.message === "Login response did not include an auth token.") {
    return error.message;
  }

  if (!error?.response) {
    return "Could not connect to the server. Please try again.";
  }

  return fallbackMessage;
}

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("auth_token");
  // console.log('[interceptor] token:', token);
  // console.log('[interceptor] url:', config.url);
  if (token) {
    config.headers["Authorization"] = `Bearer ${token}`;
  }
  return config;
});
