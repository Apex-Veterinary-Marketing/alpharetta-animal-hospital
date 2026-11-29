import { getCollection, getEntry } from "astro:content";

export async function getAllDoctors() {
  // Live Webflow list order (Meet the Team and the homepage) = our `order`.
  return (await getCollection("doctors")).sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99));
}
export async function getDoctorBySlug(slug: string) {
  return getEntry("doctors", slug);
}
export async function getHomeDoctors() {
  const all = await getAllDoctors();
  return all.filter((d) => d.data.showOnHome);
}
