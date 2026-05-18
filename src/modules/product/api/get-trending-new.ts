export async function getTrendingNew() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/trending`);
  return res.json();
}
