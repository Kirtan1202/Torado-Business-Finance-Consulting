const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "";

const buildHeaders = (token, customHeaders = {}) => ({
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
  ...customHeaders,
});

export const apiRequest = async (path, options = {}) => {
  const { token, headers = {}, body, isFormData = false, ...rest } = options;
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    headers: buildHeaders(
      token,
      isFormData ? headers : { "Content-Type": "application/json", ...headers }
    ),
    body: isFormData ? body : body ? JSON.stringify(body) : undefined,
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || "Request failed");
  }

  return payload;
};

export const uploadEntity = (path, values, fileFieldName, token, method = "POST") => {
  const formData = new FormData();

  Object.entries(values).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") {
      return;
    }

    if (key === fileFieldName && value instanceof File) {
      formData.append(fileFieldName, value);
      return;
    }

    formData.append(key, value);
  });

  return apiRequest(path, {
    method,
    token,
    body: formData,
    isFormData: true,
  });
};
