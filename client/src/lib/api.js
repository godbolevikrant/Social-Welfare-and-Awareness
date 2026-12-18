
export const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-IN', {
    dateStyle: 'medium',
  });

export async function api(path, method = 'GET', body) {
  const token = localStorage.getItem('token');

  const isFormData = body instanceof FormData;

  const headers = {
    ...(token && {
      Authorization: 'Bearer ' + token,
    }),
    ...(!isFormData && body && {
      'Content-Type': 'application/json',
    }),
  };

  const res = await fetch('/api' + path, {
    method,
    headers,
    body: body
      ? isFormData
        ? body
        : JSON.stringify(body)
      : undefined,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || 'Could not reach the server');
  }

  return data;
}
