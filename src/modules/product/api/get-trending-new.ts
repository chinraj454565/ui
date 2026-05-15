// export async function getTrendingNew() {
//   const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/trending`);
//   return res.json();
// }

export async function getTrendingNew(slug: string) {
  // const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/trending`);
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/store/dynamic-link-groups/slug/${slug}`)

     const data = await res.json();
  console.log("dynamic link data:", data);

  return data;
  // return res.json();
}