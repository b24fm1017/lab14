const BASE_URL = '/api/products';

export const getProducts = async () => {
  const res = await fetch(BASE_URL, { cache: 'no-store' });
  return res.json();
};

export const createProduct = async (data) => {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
};