'use client'

import { useState } from "react";
import { QueryClient, QueryClientProvider, useQuery,useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { Heart, Trash2 } from "lucide-react";
import { API } from "../api";
import type { favoriteProducts } from "../api/productsApi";
import { useToast } from "../hooks/useToast";
import Toast from "../components/Toast";
const FavoritesContent = () => {
  const { data: favorites = [], isLoading, error } = useQuery<favoriteProducts[], Error>({
    queryKey: ["favorites"],
    queryFn: API.products.getFavorites,
    staleTime: 5 * 60 * 1000,
  });

const queryClient = useQueryClient();
const { showToast } = useToast();

  function removeFavorites(productId:string) {
    API.products.removeFavorites(productId).then(response => {
      console.log('Item added to cart:', response);
      return queryClient.invalidateQueries({ queryKey: ['favorites'] });
    }
    )
    .catch(error => {
      console.error('Error adding item to cart:', error);
    });
    const find = favorites.find((item)=> item.id === productId)
    showToast({
     kind: "delete",
     message: `${find?.productName} removed from favorites!`,
    });
  }

  if (isLoading) {
    return <div className="p-6 text-text">Loading favorites...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-600">Error: {error.message}</div>;
  }

  return (
    <main className="min-h-screen bg-foreground p-6 text-text">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-center gap-3">
          <Heart fill="currentColor" />
          <h1 className="text-3xl font-bold">My favorites</h1>
        </div>

        {favorites.length === 0 ? (
          <p className="text-text-light">You have not added any favorites yet.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {favorites.map((favorite) => (
              <Link
                key={favorite.productId}
                href={`/products/${favorite.productId}`}
                className="rounded-xl border border-border bg-background p-5 transition hover:border-primary-dark"
              >
                <p className="text-sm text-text-light">Favorite product</p>
                <h2 className="mt-2 text-xl font-semibold">
                  {favorite.productName ?? "Unnamed product"}
                </h2>
                <p className="mt-2 break-all text-sm text-text-light">
                  Product ID: {favorite.productId}
                </p>
                <div className="flex items-center justify-between w-full mt-4">
                  {favorite.productStock !== undefined && (
                  <p className="mt-3 font-medium">
                    {favorite.productStock > 0
                      ? `${favorite.productStock} in stock`
                      : "Out of stock"}
                  </p>
                )}
                <button className="bg-red-300 p-2 rounded-lg cursor-pointer text-red-800" onClick={(event) => { event.preventDefault(); event.stopPropagation(); removeFavorites(favorite.productId); }}><Trash2/></button>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
      <Toast/>
    </main>
  );
};

const Favorites = () => {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <FavoritesContent />
    </QueryClientProvider>
  );
}
 
export default Favorites;
