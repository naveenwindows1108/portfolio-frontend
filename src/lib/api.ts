const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

const fetchOptions = {
  next: { revalidate: 3600 }, // Caches data for 1 hour to bypass Render's cold start
};

export async function getProfile() {
  try {
    const res = await fetch(`${API_URL}/profile/`, fetchOptions);
    if (!res.ok) return null;
    const data = await res.json();
    return data[0]; // Assuming DRF returns an array
  } catch (error) {
    console.error("Failed to fetch profile:", error);
    return null;
  }
}

export async function getSkills() {
  try {
    const res = await fetch(`${API_URL}/skills/`, fetchOptions);
    if (!res.ok) return [];
    return res.json();
  } catch (error) {
    return [];
  }
}

export async function getProjects() {
  try {
    const res = await fetch(`${API_URL}/projects/`, fetchOptions);
    if (!res.ok) return [];
    return res.json();
  } catch (error) {
    return [];
  }
}