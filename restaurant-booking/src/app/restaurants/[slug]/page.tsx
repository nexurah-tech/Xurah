import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getRestaurantBySlug } from "@/data/restaurants";
import RestaurantDetailClient from "./RestaurantDetailClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const restaurant = getRestaurantBySlug(slug);
  if (!restaurant) return { title: "Restaurant Not Found" };

  return {
    title: restaurant.name,
    description: restaurant.description,
    openGraph: {
      title: restaurant.name,
      description: restaurant.shortDescription,
      images: [restaurant.coverImage],
    },
  };
}

export default async function RestaurantDetailPage({ params }: Props) {
  const { slug } = await params;
  const restaurant = getRestaurantBySlug(slug);

  if (!restaurant) notFound();

  return <RestaurantDetailClient restaurant={restaurant} />;
}
