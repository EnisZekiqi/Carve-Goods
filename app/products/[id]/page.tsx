'use client'

import { useState } from "react";
import { QueryClient, QueryClientProvider,useQueryClient, useQuery,useMutation } from "@tanstack/react-query";
import { ArrowLeft, CheckCircle2, Package,ShoppingBag,Star } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { API } from "@/app/api";
import { Product } from "@/app/api/productsApi";

type Review ={
  id:string,
  rating:number
}

const ProductDetails = () => {
  const { id } = useParams() as { id: string };
  const [rating, setRating] = useState<number>(0);
  const [quantity,setQuantity]=useState(1)
  const [hoverRating, setHoverRating] = useState(0);
  
const visibleRating = hoverRating || rating;

 const { data, isLoading, error } = useQuery({
  queryKey: ["product", id],
  queryFn: () => API.products.getProductById(id),
});

const product = data?.productData?.specificProduct ?? [];
const suggestions = data?.productData.otherProducts ?? [];

 const { data : reviews} = useQuery({
    queryKey: ["reviews", id],
    queryFn: () => API.products.getReviewsProduct(id),
    staleTime: 60_000,
    gcTime: 300_000,
  });
 

const selectedProduct = reviews?.myReview?.rating ?? 0

const queryClient = useQueryClient();

const createReview = useMutation({
  mutationFn: (newReview: Review) =>
    API.products.makeReview(id, rating),

  onMutate: async (newReview) => {
    await queryClient.cancelQueries({
      queryKey: ["reviews", id],
    });
  }
    
});

const buyNow = (productId: string, quantity: number) => {
  API.products.addCartItem(productId, quantity)
    .then(response => {
      console.log('Item added to cart:', response);
    }
    )
    .catch(error => {
      console.error('Error adding item to cart:', error);
    });
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background px-4 py-10 text-text sm:px-6 lg:px-8 ">
        <div className="mx-auto grid max-w-6xl animate-pulse gap-8 rounded-3xl border border-border bg-foreground p-5 shadow-xl lg:grid-cols-2 lg:p-8">
          <div className="aspect-square rounded-2xl bg-background/80" />
          <div className="flex flex-col justify-center gap-5">
            <div className="h-4 w-28 rounded bg-background/80" />
            <div className="h-10 w-3/4 rounded bg-background/80" />
            <div className="h-24 w-full rounded bg-background/80" />
            <div className="h-16 w-full rounded bg-background/80" />
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-4 text-text">
        <div className="rounded-2xl border border-border bg-foreground p-8 text-center shadow-lg">
          <h1 className="text-2xl font-bold">Unable to load this product</h1>
          <p className="mt-2 text-text-light">{error.message}</p>
          <Link href="/products" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-text px-4 py-3 font-semibold text-background">
            <ArrowLeft size={18} /> Back to products
          </Link>
        </div>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-4 text-text">
        <div className="rounded-2xl border border-border bg-foreground p-8 text-center shadow-lg">
          <h1 className="text-2xl font-bold">Product not found</h1>
          <p className="mt-2 text-text-light">This product may have been removed or is no longer available.</p>
          <Link href="/products" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-text px-4 py-3 font-semibold text-background">
            <ArrowLeft size={18} /> Back to products
          </Link>
        </div>
      </main>
    );
  }

  const inStock = product.stock > 0;

  return (
    <main className="min-h-screen bg-background mask-y-from-90% mask-y-to-100% mask-x-from-90% mask-x-to-100% px-4 py-8 text-text sm:px-6 lg:px-8 lg:py-12">
      <div className="mx-auto max-w-6xl">
        <Link href="/products" className="mb-6 inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-text-light transition-colors hover:bg-foreground hover:text-text">
          <ArrowLeft size={18} /> Back to products
        </Link>

        <section className="grid overflow-hidden rounded-3xl border border-border/70 bg-foreground shadow-xl lg:grid-cols-2">
          <div className="relative p-4 sm:p-6 lg:p-8">
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-background shadow-inner">
              <img
                src={product.imageUrl}
                alt={product.name}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/25 to-transparent" />
            </div>
          </div>

          <div className="flex flex-col justify-center border-t border-border p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-12">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-text-light">
                <Package size={16} /> Product details
              </span>
              <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${inStock ? "bg-green-200 text-green-900" : "bg-red-200 text-red-900"}`}>
                {inStock ? "In stock" : "Out of stock"}
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">{data.name}</h1>
            <p className="mt-5 text-base leading-7 text-text-light">{product.description}</p>

            <div className="my-8 grid grid-cols-3 gap-4 w-full border-y border-border py-5">
              <div>
                <p className="text-sm text-text-light">Price</p>
                <p className="mt-1 text-3xl font-bold">${product.price}</p>
              </div>
              <div className="text-end col-span-2">
                <p className="text-sm text-text-light">Availability</p>
                <p className="mt-1 inline-flex items-center gap-1.5 font-semibold">
                  <CheckCircle2 size={17} className={inStock ? "text-green-600" : "text-red-600"} />
                  {product.stock} available
                </p>
              </div>
              <div className="flex items-center justify-between col-span-3">
                <p className="text-sm text-text-light">Order Quantity</p>
                <input
                  id="quantity"
                  type="number"
                  name="quantity"
                  min="1"
                  max={selectedProduct.stock}
                  value={quantity}
                   onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-[100px] rounded-xl text-center border border-border bg-foreground px-4 py-3 text-text outline-none transition focus:border-text focus:ring-2 focus:ring-text/20"
                />
              </div>
            </div>
            <div className="flex items-center justify-between w-full mb-4">
              <div className="flex flex-col items-start gap-2">
                <p className="text-text-light text-sm font-light">
                Give this product a review!
              </p>
              <p className="text-text-lighter text-xs font-light">
                Average Rating : <b> <b>{reviews?.averageRating}</b> / 5</b>
              </p>
              </div>
              <div className="flex items-center gap-2">
              <div
                role="radiogroup"
                aria-label="Product rating"
                className="flex items-center gap-1"
              >
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                  disabled={selectedProduct}
                    key={rating}
                    type="button"
                    role="radio"
                    aria-label={`${rating} star${rating > 1 ? "s" : ""}`}
                    aria-checked={rating === rating}
                   onClick={() => {
                      setRating(rating);
                      createReview.mutate({id,rating});
                    }}
                    onMouseEnter={() => setHoverRating(rating)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="rounded-md p-1 text-amber-400 transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
                  >
                    <Star
                      size={22}
                      strokeWidth={1.8}
                      fill={rating <= selectedProduct ?  "currentColor" : "none"}
                    />
                  </button>
                ))}
              </div>

          </div>
            </div>
            <div className="flex items-center gap-4 w-full justify-between">
              <button onClick={()=>buyNow(id,quantity)} className="inline-flex w-full items-center justify-center rounded-xl gap-2 bg-background text-text py-3.5 px-5 font-semibold cursor-pointer hover:bg-background/70 transition-colors"><ShoppingBag size={18}/> Add to Cart</button>
              <Link href="/products" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-text px-5 py-3.5 font-semibold text-background transition-colors hover:bg-text-light">
              <ArrowLeft size={18} /> Continue shopping
            </Link>
            </div>
          </div>
        </section>
      </div>
      <div className="grid grid-cols-5">
        {suggestions.map((items)=>(
          <div>{items.name}</div>
        ))}
      </div>
    </main>
  );
};

export default function Page() {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <ProductDetails />
    </QueryClientProvider>
  );
}
