const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";

export const getTeam = async () => {
  const response = await fetch(`${API_BASE_URL}/api/team`);
  const payload = await response.json();
  
  if (!response.ok || !payload.success) {
    throw new Error(payload.message || "Failed to fetch team content");
  }
  
  return payload.data;
};

