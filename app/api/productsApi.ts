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
}

export const productSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  price: z.string(),
  stock: z.number().int(),
  imageUrl: z.string(),
  categoryId: z.string().min(1),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

const PaginatedProductResponseSchema = z.object({
  success: z.boolean(),
  data: z.array(productSchema),
  pagination: z.object({
    page: z.number(),
    limit: z.number(),
    total: z.number().or(z.string()).optional(),
    totalPages: z.number().optional(),
  }),
});

export type Product = z.infer<typeof productSchema>;
export type PaginatedProducts = z.infer<typeof PaginatedProductResponseSchema>;


export const apiClient = {
  products:{
    getProducts: async ({ page, limit, search,order,sortBy,minPrice,maxPrice }: Products): Promise<PaginatedProducts | null> => {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
        search,
        order,
        sortBy: sortBy || '',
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
      // Look at your console! This error will now disappear.
      console.error("Data validation failed for products list", parsed.error);
      return null; 
    }
    
    return parsed.data;
  },
  getProductById:async(id:string):Promise<Product|null>=>{
    const rawData = await request<unknown>(`api/products/products/${id}`)
    const parsed = productSchema.safeParse(rawData);
    if (!parsed.success) {
      console.error("Data validation failed for product details", parsed.error);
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
  }
 }
}
