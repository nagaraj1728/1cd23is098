const API_URL = "http://4.224.186.213/evaluation-service/notifications";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJuYWdhcmFqLjIzaXNlQGNhbWJyaWRnZS5lZHUuaW4iLCJleHAiOjE3ODI3MTg0MTIsImlhdCI6MTc4MjcxNzUxMiwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjZjMmNhMGZkLThiN2QtNGNlMi1hZGUzLTVlNzFiNmE5OGUyZSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6Im5hZ2FyYWogayBtIiwic3ViIjoiOGQwY2RjM2UtZGNmYS00OGQ2LTk1M2MtYTk1M2QwOTVhM2YyIn0sImVtYWlsIjoibmFnYXJhai4yM2lzZUBjYW1icmlkZ2UuZWR1LmluIiwibmFtZSI6Im5hZ2FyYWogayBtIiwicm9sbE5vIjoiMWNkMjNpczA5OCIsImFjY2Vzc0NvZGUiOiJBcG5wVG0iLCJjbGllbnRJRCI6IjhkMGNkYzNlLWRjZmEtNDhkNi05NTNjLWE5NTNkMDk1YTNmMiIsImNsaWVudFNlY3JldCI6Ik5aRmJYVVdxeUNIc0RLQlQifQ.8nZu_5uUR1OyuLv-PcHSIzU6VtmPXYNkOP04pIRg5pE";

export async function fetchNotifications(page = 1, limit = 10) {
  const response = await fetch(
    `${API_URL}?page=${page}&limit=${limit}`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.json();
}