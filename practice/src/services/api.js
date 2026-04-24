const BASE_URL = "http://localhost:3000";

export const getSnacks = async () => {
  const res = await fetch(`${BASE_URL}/snacks`);
  return res.json();
};

export const getStudents = async () => {
  const res = await fetch(`${BASE_URL}/students`);
  return res.json();
};

export const getOrders = async () => {
  const res = await fetch(`${BASE_URL}/orders`);
  return res.json();
};

export const createStudent = async (data) => {
  const res = await fetch(`${BASE_URL}/students`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const createOrder = async (data) => {
  const res = await fetch(`${BASE_URL}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};