// In local development, use the local Express API unless explicitly overridden.
// For deployment, set VITE_API_BASE_URL in the hosting provider's environment.
const DEFAULT_API_BASE = import.meta.env.DEV
  ? "http://localhost:5001/api"
  : "https://food-flow-backend-jet.vercel.app/api";
const API_BASE = (import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE).replace(/\/+$/, "");

async function readJsonResponse(response, fallbackMessage) {
  const text = await response.text();
  let data = {};
  if (text) {
    try { data = JSON.parse(text); }
    catch { throw new Error(`API returned non-JSON data (HTTP ${response.status}). Check the backend URL.`); }
  }
  if (!response.ok) {
    throw new Error(data.error || data.message || `${fallbackMessage} (HTTP ${response.status})`);
  }
  return data;
}

async function apiFetch(path, options, fallbackMessage) {
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, options);
  } catch (error) {
    throw new Error(`Cannot reach FoodFlow API at ${API_BASE}. Make sure the backend is running and frontend/.env points to port 5001. (${error.message})`);
  }
  return readJsonResponse(response, fallbackMessage);
}

export const authAPI = {
  signup: async ({ email, password, full_name, role, outlet_name }) => {
    return apiFetch("/auth/signup", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, full_name, role, outlet_name }),
    }, "Signup failed");
  },

  signin: async ({ email, password }) => {
    return apiFetch("/auth/signin", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    }, "Sign in failed");
  },

  getProfile: async (userId) => {
    return apiFetch(`/auth/profile/${encodeURIComponent(userId)}`, undefined, "Failed to fetch profile");
  },
};

export const foodAPI = {
  getAll: async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.category) params.set("category", filters.category);
    if (filters.outlet_name) params.set("outlet_name", filters.outlet_name);
    if (filters.available !== undefined) params.set("available", filters.available);

    return apiFetch(`/food?${params.toString()}`, undefined, "Failed to fetch menu items");
  },

  getById: async (id) => {
    return apiFetch(`/food/${encodeURIComponent(id)}`, undefined, "Failed to fetch food item");
  },

  add: async (foodData) => {
    return apiFetch("/food/add", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(foodData),
    }, "Failed to add food item");
  },

  update: async (id, foodData) => {
    return apiFetch(`/food/${encodeURIComponent(id)}`, {
      method: "PUT", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(foodData),
    }, "Failed to update food item");
  },

  delete: async (id) => {
    return apiFetch(`/food/${encodeURIComponent(id)}`, { method: "DELETE" }, "Failed to delete food item");
  },
};

export const orderAPI = {
  create: (orderData) => apiFetch("/orders", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(orderData),
  }, "Failed to create order"),

  createPaymentOrder: (amount) => apiFetch("/orders/payment/create", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount }),
  }, "Failed to create payment order"),

  verifyPaymentAndCreateOrder: (payload) => apiFetch("/orders/payment/verify", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }, "Failed to verify payment"),

  getByUser: (userId) => apiFetch(`/orders/${encodeURIComponent(userId)}`, undefined, "Failed to fetch orders"),
  getAll: (status = "") => apiFetch(`/orders/all${status ? `?status=${encodeURIComponent(status)}` : ""}`, undefined, "Failed to fetch all orders"),
  getById: (id) => apiFetch(`/orders/single/${encodeURIComponent(id)}`, undefined, "Failed to fetch order"),

  updateStatus: (id, status) => apiFetch(`/orders/${encodeURIComponent(id)}`, {
    method: "PUT", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  }, "Failed to update order status"),

  delete: (id) => apiFetch(`/orders/${encodeURIComponent(id)}`, { method: "DELETE" }, "Failed to delete order"),
};

export const aiAPI = {
  recommend: (payload) => apiFetch("/ai/recommendations", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }, "Could not get recommendations"),
};

export const systemAPI = {
  health: () => apiFetch("/health", undefined, "Backend health check failed"),
};
