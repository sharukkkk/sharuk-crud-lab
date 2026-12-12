const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

export async function getProjects() {
  return request("/api/projects");
}

export async function createProject(project) {
  return request("/api/projects", {
    method: "POST",
    body: JSON.stringify(project),
  });
}

export async function updateProject(id, project) {
  return request(`/api/projects/${id}`, {
    method: "PUT",
    body: JSON.stringify(project),
  });
}

export async function deleteProject(id) {
  return request(`/api/projects/${id}`, { method: "DELETE" });
}

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed (${response.status})`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}
