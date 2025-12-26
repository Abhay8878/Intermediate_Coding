const BASE_URL = "http://localhost:5000/api/menu";
const headers = {
  "Content-Type": "application/json",
  role: "admin"
};

export const getMenu = async () => {
  const res = await fetch(BASE_URL);
  return res.json();
};

export const addMenu = async (item) => {
  await fetch(BASE_URL, {
    method: "POST",
    headers,
    body: JSON.stringify(item)
  });
};

export const deleteMenu = async (id) => {
  await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
    headers
  });
};
