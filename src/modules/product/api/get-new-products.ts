export async function getNewProducts() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products?sortBy=new`);
  return res.json();
}
