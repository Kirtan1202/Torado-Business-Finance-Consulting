const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";

export const getCompanyHistory = async () => {
  const response = await fetch(`${API_BASE_URL}/api/companyhistory`);
  const payload = await response.json();
  
  if (!response.ok || !payload.success) {
    throw new Error(payload.message || "Failed to fetch company history content");
  }
  
  return payload.data;
};

