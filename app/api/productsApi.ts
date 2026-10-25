import { z } from 'zod';
import { request } from './apiClient';


interface Products {
  page: number;
  limit: number;
  search:string;
  order:string;
  sortBy?:string;
   minPrice?:number |null,
    maxPrice?:number | null
    categoryId?:string | null
}

export const productSchema = z.object({
  id: z.string(),
  name: z.string(),
  // The products list currently omits description, while the product-details
  // endpoint includes it.
  description: z.string().optional(),
  price: z.string(),
  stock: z.number().int(),
  imageUrl: z.string(),
  categoryId: z.string().min(1),
  categoryName: z.string().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

// The products endpoint returns favorites as `{ id: productId }`, while the
// create-favorite endpoint returns `{ userId, productId, createdAt }`.
// Normalize both representations so the rest of the app can use productId.
export const favoriteSchema = z
  .object({
    id: z.string().optional(),
    userId: z.string().optional(),
    productId: z.string().optional(),
    createdAt: z.string().datetime().optional(),
    productName: z.string().optional(),
    productStock: z.number().int().optional(),
  })
  .transform((favorite, context) => {
    const productId = favorite.productId ?? favorite.id;

    if (!productId) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Favorite must contain either id or productId',
      });
      return z.NEVER;
    }

    return {
      ...favorite,
      id: productId,
      productId,
    };
  });

const FavoritesResponseSchema = z.union([
  z.array(favoriteSchema),
  z.object({ result: z.array(favoriteSchema) }).transform(({ result }) => result),
  z.object({ data: z.array(favoriteSchema) }).transform(({ data }) => data),
  z.object({ favorites: z.array(favoriteSchema) }).transform(({ favorites }) => favorites),
]);

export const categorySchema = z.object({
  id: z.string(),
  name: z.string(),
});

const PaginatedProductResponseSchema = z.object({
  success: z.boolean(),
  categories: z.array(categorySchema).optional().default([]),
  data: z.array(productSchema),
  myFavorites: z
    .array(favoriteSchema)
    .nullish()
    .transform((favorites) => favorites ?? []),
  pagination: z.object({
    page: z.number(),
    limit: z.number(),
    total: z.number().or(z.string()).optional(),
    totalPages: z.number().optional(),
  }),
});

export type Product = z.infer<typeof productSchema>;
export type Category = z.infer<typeof categorySchema>;
export type PaginatedProducts = z.infer<typeof PaginatedProductResponseSchema>;
export type favoriteProducts = z.infer<typeof favoriteSchema>

const ProductDetailsResponseSchema = z.object({
  message: z.string(),
  productData: z.object({
    specificProduct: productSchema,
    otherProducts: z.array(productSchema),
  }),
});

export type ProductDetailsResponse = z.infer<
  typeof ProductDetailsResponseSchema
>;

export const apiClient = {
  products:{
    getProducts: async ({ page, limit, search,order,sortBy,minPrice,maxPrice,categoryId }: Products): Promise<PaginatedProducts> => {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
        search,
        order,
        sortBy: sortBy || '',
        categoryId: categoryId || '',
      });

      if (minPrice != null) {
        params.set('minPrice', String(minPrice));
      }

      if (maxPrice != null) {
        params.set('maxPrice', String(maxPrice));
      }

      const rawData = await request<unknown>(
        `api/products/products?${params.toString()}`,
      );
      
    const parsed = PaginatedProductResponseSchema.safeParse(rawData);

    if (!parsed.success) {
      console.error("Data validation failed for products list", parsed.error);
      throw new Error(`Products response validation failed: ${parsed.error.message}`);
    }
    
    return parsed.data;
  },
  getProductById: async (
  id: string
): Promise<ProductDetailsResponse | null> => {
  const rawData = await request<unknown>(
    `api/products/products/${id}`
  );

  const parsed = ProductDetailsResponseSchema.safeParse(rawData);

  if (!parsed.success) {
    console.error("Product details validation failed:", parsed.error.issues);
    return null;
  }

  return parsed.data;
},
  addCartItem:async(productId:string,quantity:number):Promise<unknown>=>{
    const rawData = await request<unknown>(`api/products/cart/items`,{
      method:'POST',
      body:JSON.stringify({productId,quantity}),
      credentials:'include'
    })
    return rawData;
  },
  getCartItems:async():Promise<unknown>=>{
    const rawData = await request<unknown>(`api/products/user/cart`,{
      method:'GET',
      credentials:'include'
    })
    return rawData;
  },
  updateQuantity:async(productId:string,quantity:number):Promise<unknown>=>{
    const rawData = await request<unknown>(`api/products/cart/items/quantity`,{
      method:'PATCH',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({productId,quantity}),
      credentials:'include'
    })
    return rawData;
  },
  removeProduct:async(productId:string):Promise<unknown>=>{
    const rawData= await request<unknown>(`api/products/cart/items/${productId}`,{
      method:'DELETE',
      credentials:'include'
    })
    return rawData;
  },
  orderNow:async():Promise<unknown>=>{
     const rawData = await request<unknown>(`api/products/orders`,{
      method:'POST',
      credentials:'include'
    })
    return rawData;
  },
  getOrder:async():Promise<unknown>=>{
    const rawData = await request<unknown>(`api/products/orders`,{
      method:'GET',
      credentials:'include'
    })
    return rawData;
  },
  makeReview:async(productId:string,rating:number):Promise<unknown>=>{
    const rawData = await request<unknown>(`api/products/review`,{
      method:'POST',
       body: JSON.stringify({
      productId,
      rating,
    }),
      credentials:'include'
    })
    return rawData;
  },
  getReviewsProduct:async(productId:string):Promise<unknown>=>{
    const rawData = await request<unknown>(`api/products/${productId}/review`)
    return rawData;
  },
  addFavorites:async(productId:string):Promise<unknown>=>{
    const rawData = await request<unknown>(`api/products/favorites`,{
      method:'POST',
      body:JSON.stringify({
        productId
      })
      ,credentials:'include'
    })
    return rawData;
  },
  getFavorites:async():Promise<favoriteProducts[]>=>{
    const rawData = await request<unknown>(`api/products/favorites`,{
      method:'GET',
      credentials:'include'
    })

    const parsed = FavoritesResponseSchema.safeParse(rawData);

    if (!parsed.success) {
      console.error("Data validation failed for favorites", parsed.error);
      throw new Error(`Favorites response validation failed: ${parsed.error.message}`);
    }

    return parsed.data;
  },
  removeFavorites:async(productId:string):Promise<unknown>=>{
    const rawData = await request<unknown>(`api/products/favorites/${productId}`,{
      method:'DELETE',
      credentials:'include'
    })
    return rawData
  }
 }
}
