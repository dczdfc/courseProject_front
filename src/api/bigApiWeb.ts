import api from "./axios";

export async function registerUser(data: {
  username: string;
  email: string;
  password: string;
}) {
  const response = await api.post(
    "/auth/register",
    data
  );

  return response.data;
}

export async function loginUser(data: {
  email: string;
  password: string;
}) {
  const response = await api.post(
    "/auth/login",
    data
  );

  return response.data;
}

export async function currentUser() {
  const response = await api.get("/users/current");

  return response.data;
}
export async function loadTasks() {
    const res = await api.get("/tasks/today");
    return res.data;
  }