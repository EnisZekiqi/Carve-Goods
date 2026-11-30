'use client'

import { API } from "@/app/api";
import { QueryClient, QueryClientProvider,useQuery, useQueryClient } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Delete, DeleteIcon, Edit, ImageUp, Loader2, RotateCcw, Save, Search, Trash, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { motion,AnimatePresence } from "motion/react";
import { productSchema } from "@/app/api/adminApi";
import { Product } from "@/app/api/adminApi";
import { useToast } from "@/app/hooks/useToast";
import Toast from "@/app/components/Toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";

type SelectedProduct={
    categoryId:string,
    createdAt:string,
    description:string,
    id:string,
    imageUrl:string,
    name:string,
    price:string,
    stock:string,
    updatedAt:string
}

const AdminProducts = () => {
    
        const router = useRouter();
        const searchParams = useSearchParams();
        const selectedSearch = searchParams.get("search_query") ?? ""
        const [search,setSearch]=useState(selectedSearch)
        const [page,setPage]=useState(1)
        const { showToast } = useToast();
        const [selectToEdit,setSelectToEdit]=useState<SelectedProduct | null>(null) /// for editing the product
        const [selectToDelete,setSelectToDelete]=useState(null)
        const queryClient = useQueryClient();

        const {data,isLoading,error}=useQuery({
        queryKey:['adminProducts',page,selectedSearch],
        queryFn:()=>API.admin.getProducts(10,page,selectedSearch),
        staleTime: 5 * 60 * 1000, // 5 minutes
        gcTime: 30 * 60 * 1000,
         })

    const products = data?.result?.products ?? []
    
    function searchProducts() {
    const params = new URLSearchParams();
    params.set("view", "Products");
    if (search.trim()) {
        params.set("search_query", search.trim());
    }

    setPage(1)
    router.replace(`/admin/dashboard?${params.toString()}`)
    }

    function resetFilters() {
  setSearch("");
  setPage(1);

  router.replace("/admin/dashboard?view=Products");
}

const editProductSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  price: z.string(),
  stock: z.number().int().min(0),
});

const ProductForm = useForm<z.infer<typeof editProductSchema>>({
  resolver: zodResolver(editProductSchema),
  mode: "onBlur",
});

async function editProduct(productId:string,data:Product) {
   try {
     await API.admin.editProducts(productId,data)
     showToast({
      kind:'create',
      message:'Update went successfully '
    })
    queryClient.invalidateQueries({ queryKey: ['adminProducts'] });
   setTimeout(() => {
     setSelectToEdit(null)
   }, 1500);
   } catch (error) {
     showToast({
    kind: "error",
    message: error instanceof Error
      ? error.message
      : "Something went wrong.",
  });
   }
}

async function deleteProduct(productId:string) {
    try {
     await API.admin.deleteProduct(productId)
     showToast({
      kind:'delete',
      message:'Delete went successfully '
    })
    queryClient.invalidateQueries({ queryKey: ['adminProducts'] });
    setTimeout(() => {
     setSelectToDelete(null)
   }, 1500);
    } catch (error) {
       showToast({
    kind: "error",
    message: error instanceof Error
      ? error.message
      : "Something went wrong.",
  }); 
    }
}

 if (isLoading) {
        return 'Loading...'
    }

    if (error) {
        return 'Try Again , problem has accoured !'
    }


    return ( 
        <>
        <div className="mb-6">
        <h1 className="text-3xl font-semibold">Products</h1>
        <p className="text-text-light text-sm mt-1">
          Manage all the products , generate new products or remove products that aren't in stock.
        </p>
        <div className="flex items-center justify-between w-full mt-6">
            <input type="text"
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
             placeholder="Search products" 
            className="w-[300px] rounded-xl border border-border bg-foreground/70 px-4 py-2 text-sm text-text outline-none transition placeholder:text-text-lighter focus:border-primary-dark focus:ring-4 focus:ring-primary-dark/15 disabled:opacity-60" 
            />
            <div className="flex items-center gap-2">
                <button onClick={searchProducts} className="px-4 cursor-pointer bg-primary-dark hover:bg-primary-dark/70 transition-all duration-300 py-2 rounded-xl text-sm text-text flex items-center gap-1"><Search size={18}/> Search</button>
            <button onClick={resetFilters} className="bg-text text-foreground px-4 py-2 rounded-xl cursor-pointer text-sm flex items-center gap-1 hover:bg-text/70 transition-all duration-300" ><RotateCcw size={18}/> Reset Filter</button>
            </div>
        </div>
       <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden mt-6">
            <div className="p-6 border-b border-border flex justify-between items-center">
            <div>
                <h3 className="text-base font-semibold text-text">Products for Users</h3>
                <p className="text-text-lighter text-xs mt-0.5">Products that users are allowed to purchase , add to cart and put to favorites</p>
            </div>
            <span className="bg-primary-dark/10 text-primary-dark text-xs px-2.5 py-1 rounded-full font-medium">
                {data?.result.total} Total Products
            </span>
            </div>
            <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead className="bg-background/50 border-b border-border text-xs uppercase tracking-wider text-text-light">
                <tr>
                    <th className="px-6 py-3.5 font-semibold">Name</th>
                    <th className="px-6 py-3.5 font-semibold">Price</th>
                    <th className="px-6 py-3.5 font-semibold">Stock</th>
                    <th className="px-6 py-3.5 font-semibold">Created At</th>
                    <th className="px-6 py-3.5 font-semibold">Updated At</th>
                    <th className="px-6 py-3.5 font-semibold">Edit</th>
                    <th className="px-6 py-3.5 font-semibold">Delete</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-border">
                {products.map((item: any, idx: number) => (
                    <tr key={idx} className="hover:bg-background/40 transition-colors">
                    <td className="px-6 py-4 font-medium text-text">{item.name}</td>
                    <td className="px-6 py-4 text-primary-dark">${item.price}</td>
                    <td className="px-6 py-4 font-medium text-xs text-primary-light">{item.stock}</td>
                    <td className="px-6 py-4 font-mono text-xs text-text-lighter">{new Date(item.createdAt).toLocaleString()}</td>
                    <td className="px-6 py-4 font-mono text-xs text-text-lighter">{new Date(item.updatedAt).toLocaleString()}</td>
                     <td className="px-6 py-4 font-medium text-text"><button onClick={()=>setSelectToEdit(item)} className="cursor-pointer hover:text-text-light transition-all duration-300"><Edit size={20}/></button></td>
                      <td className="px-6 py-4 font-medium text-text"><button onClick={()=>setSelectToDelete(item)} className="cursor-pointer hover:text-red-300 transition-all duration-300"><Trash size={20}/></button></td>
                    </tr>
                ))}
                </tbody>
            </table>
            </div>
        </div>
        <div className="flex items-center justify-between w-full mt-6">
            <div className="space-y-2">
                <p className="text-xs text-text-lighter font-light flex items-center gap-1">Current Page : <em className="text-primary-dark">{data?.result.page}</em></p>
             <p className="text-xs text-text-lighter font-light flex items-center gap-1">Total Pages : <em className="text-primary-dark">{data?.result.totalPages}</em></p>
            </div>
            <div className="space-x-2">
                <button onClick={()=>setPage(page - 1)} disabled={page === 1} className="bg-background disabled:opacity-50 p-2 rounded-xl border border-border cursor-pointer hover:bg-background/70 transition-all duration-300"><ChevronLeft/></button>
                <button onClick={()=>setPage(page + 1)} disabled={page === data?.result.totalPages } className="bg-background disabled:opacity-50 p-2 rounded-xl border border-border cursor-pointer hover:bg-background/70 transition-all duration-300"><ChevronRight/></button>
            </div>
        </div>
      </div>
      {selectToDelete && (
        <>
        <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setSelectToDelete(null)}
      className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
    />
    <motion.div
     initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.98 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    className="fixed inset-0 z-50 m-auto flex h-fit max-h-[90vh] w-[calc(100%-2rem)] p-4 max-w-xl flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl">
        <h1 className="text-2xl font-medium text-text">Submit Deletion</h1>
        <p className="text-sm font-normal text-text-lighter">
            Are you sure that you want to delete Product : <em className="text-primary-dark font-medium underline">{selectToDelete.name}</em>.
            After deletion there is no other methods to bring back the product , confirm with caution
        </p>
        <div className="flex items-center justify-end gap-4 w-full mt-4">
            <button onClick={()=>setSelectToDelete(null)} className="rounded-lg border border-border cursor-pointer px-4 py-2.5 text-sm font-medium text-text transition hover:bg-border">Cancel</button>
            <button onClick={()=>deleteProduct(selectToDelete.id)} className="rounded-lg border border-border cursor-pointer px-4 py-2.5 text-sm font-medium text-text transition bg-primary-dark hover:bg-primary-dark/70">Delete Product</button>
        </div>
    </motion.div>
        </>
      )}
{selectToEdit && (
  <>
    {/* Backdrop */}
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setSelectToEdit(null)}
      className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
    />

    {/* Modal */}
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.98 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="fixed inset-0 z-50 m-auto flex h-fit max-h-[90vh] w-[calc(100%-2rem)] max-w-xl flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-6 py-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-text">
            Edit Product
          </h2>
          <p className="mt-1 text-xs text-text-light">
            Update your product information
          </p>
        </div>

        <button
          onClick={() => setSelectToEdit(null)}
          className="rounded-lg p-2 text-text-light transition hover:bg-border hover:text-text"
        >
          <X size={20} />
        </button>
      </div>

      {/* Form Content */}
      <form onSubmit={ProductForm.handleSubmit((data) => editProduct(selectToEdit.id, data))} className="flex flex-col gap-5 overflow-y-auto p-6">

        {/* Product Image & Preview */}
        <div className="flex items-center gap-4 rounded-xl border border-border bg-background p-3">
          {selectToEdit.imageUrl ? (
            <img
              src={selectToEdit.imageUrl}
              alt={selectToEdit.name}
              className="h-20 w-20 rounded-lg border border-border object-cover"
            />
          ) : (
            <div className="flex h-20 w-20 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-border text-text-light">
              <ImageUp size={22} />
              <span className="text-[10px]">No Image</span>
            </div>
          )}

          <div className="min-w-0">
            <p className="text-xs font-medium text-text-light">
              Product Preview
            </p>
            <h3 className="mt-1 truncate font-medium text-text">
              {selectToEdit.name}
            </h3>
            <p className="mt-1 text-xs text-text-light">
              Current product image
            </p>
          </div>
        </div>

        {/* Product Name */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-text">
            Product Name
          </label>
          <input
            type="text"
            placeholder="Enter product name"
             {...ProductForm.register("name")}
            defaultValue={selectToEdit.name}
            className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none transition placeholder:text-text-light/60 focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-text">
            Description
          </label>
          <textarea
            placeholder="Write a product description..."
            {...ProductForm.register("description")}
            defaultValue={selectToEdit.description}
            rows={3}
            className="w-full resize-none rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none transition placeholder:text-text-light/60 focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        {/* Price & Stock */}
        <div className="grid grid-cols-2 gap-4">

          <div className="space-y-2">
            <label className="text-sm font-medium text-text">
              Price ($)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-text-light">
                $
              </span>
              <input
                type="number"
                placeholder="0.00"
                {...ProductForm.register("price")}
                defaultValue={selectToEdit.price}
                className="w-full rounded-lg border border-border bg-background py-2.5 pl-7 pr-3 text-sm text-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-text">
              Stock Quantity
            </label>
           <input
            type="number"
            min={0}
            step={1}
            placeholder="0"
            {...ProductForm.register("stock", {
                valueAsNumber: true,
            })}
            defaultValue={selectToEdit.stock}
            className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

        </div>
        <div className="flex items-center justify-end gap-3 border-t border-border bg-background pt-4">
        <button
          onClick={() => setSelectToEdit(null)}
          className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-text transition hover:bg-border"
        >
          Cancel
        </button>

        <button
        disabled={ProductForm.formState.isSubmitting}
        type="submit"
          className="flex items-center gap-2 cursor-pointer rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
        >
          <Save size={16} />
         {ProductForm.formState.isSubmitting ? <Loader2 className="mx-auto animate-spin"/> : "Save Changes"}
        </button>
      </div>
      </form>

      
    </motion.div>
  </>
)}
<Toast/>
        </>
     );
}
 
export default function Page (){
  const [queryClient] = useState(() => new QueryClient());

  return(
    <QueryClientProvider client={queryClient}>
      <AdminProducts />
    </QueryClientProvider>
  )
}