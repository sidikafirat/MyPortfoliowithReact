const API_URL =
  process.env.REACT_APP_API_URL || "http://localhost:8080";

export async function getProfile() {
  const response = await fetch(`${API_URL}/api/profile`);

  if (!response.ok) {
    throw new Error("Profile could not be loaded");
  }

  return response.json();
}

export async function login(username, password) {
  const response = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error("Invalid username or password");
  }

  return response.json();
}

export async function updateProfile(profile, token) {
  const response = await fetch(
    `${API_URL}/api/admin/profile`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(profile),
    }
  );

  if (!response.ok) {
    throw new Error("Profile could not be updated");
  }

  return response.json();
}

async function skillsRequest(path, method = "GET", token, data) {
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      ...(token && { Authorization: `Bearer ${token}` }),
      ...(data && { "Content-Type": "application/json" }),
    },
    ...(data && { body: JSON.stringify(data) }),
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error("Session expired. Please sign in again.");
    }

    throw new Error(`Skill operation failed (${response.status})`);
  }

  return response.status === 204
    ? null
    : response.json();
}

export function getSkills() {
  return skillsRequest("/api/skills");
}

export function getAdminSkills(token) {
  return skillsRequest("/api/admin/skills", "GET", token);
}

export function createSkill(skill, token) {
  return skillsRequest("/api/admin/skills", "POST", token, skill);
}

export function updateSkill(id, skill, token) {
  return skillsRequest(`/api/admin/skills/${id}`, "PUT", token, skill);
}

export function deleteSkill(id, token) {
  return skillsRequest(`/api/admin/skills/${id}`, "DELETE", token);
}