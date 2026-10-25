'use client'
import {useMemo, useState} from "react";
import { QueryClient, QueryClientProvider,useQuery, useQueryClient } from "@tanstack/react-query";
import { PaginatedBlogResponse } from "../api/blogApi";
import { API } from "../api";
import { PaginatedProducts } from "../api/productsApi";
import {useRouter} from "next/navigation";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useToast } from "../hooks/useToast";
import Toast from "../components/Toast";
import { LayoutArrowDown,LayoutArrowRight,ArrowUpAZ,ArrowDownZA,SlidersHorizontal,ArrowRight,SearchAlert,ArrowLeft,ShoppingCart,Search,X,ArrowUp10,ArrowDown10, RefreshCcw, Cable, Shirt, Book, Heart } from "lucide-react";
import { Tooltip } from 'react-tooltip';
import { motion,AnimatePresence } from "motion/react";
function parsePriceParam(value: string | null): number | null {
  if (!value) {
    return null;
  }

  const price = Number(value);
  return Number.isFinite(price) ? price : null;
}
export interface ProductDetails {
  id:string;
  name:string;
    description:string;
    price:string;
    stock: number;
    imageUrl: string;
    categoryId:string;
}
const Products = () => {
const { showToast } = useToast();
const queryClient = useQueryClient();
  const router = useRouter();
const searchParams = useSearchParams();
const selectedSearch = searchParams.get("search_query") ?? ""
const selectedMinPrice = parsePriceParam(searchParams.get("min_price"));
const selectedMaxPrice = parsePriceParam(searchParams.get("max_price"));
    const [openFilter,setOpenFilter]=useState(false)//// in mobile only!! it allows to show the filters like min/max filter and layout change with sorting 
    const [layoutProducts,setLayoutProducts]=useState('grid') //// default grid layout for the products cards
    const [order, setOrder] = useState<"asc" | "desc">("asc")///// this is to select the order of the sort highest to lowest
    const [sortBy, setSortBy] = useState<"name" | "price">("name") /// this is to select you want the order by the name or the price 
    const [categoryId,setCategoryId]=useState('')
    const [page,setPage]=useState(1)//// state to change the pages 
    const [selectedProduct,setSelectedProduct]=useState<ProductDetails |null>(null)////state to take the selected product for the add to cart
    const [search, setSearch] = useState(selectedSearch);
    const [minPrice,setMinPrice]=useState<number|null>(() => parsePriceParam(searchParams.get("min_price")))
    const [maxPrice,setMaxPrice]=useState<number|null>(() => parsePriceParam(searchParams.get("max_price")))
     
    const { data, isLoading, error } = useQuery<PaginatedProducts, Error>({
  queryKey: ['products', page, selectedSearch, sortBy,order, selectedMinPrice, selectedMaxPrice,categoryId],
  queryFn: () => API.products.getProducts({ page, limit: 10, search: selectedSearch,sortBy,order,minPrice:selectedMinPrice, maxPrice:selectedMaxPrice,categoryId }),
  placeholderData: (previousData) => previousData,
  staleTime: 5 * 60 * 1000, // 5 minutes
gcTime: 30 * 60 * 1000,
});

function searchProducts() {
  const params = new URLSearchParams();

  if (search.trim()) {
    params.set("search_query", search.trim());
  }

  if (minPrice !== null) {
    params.set("min_price", String(minPrice));
  }

  if (maxPrice !== null) {
    params.set("max_price", String(maxPrice));
  }

  params.set("sort", sortBy);
  params.set("order",order)
  params.set("category",categoryId)
  setPage(1);
  router.push(`/products?${params.toString()}`);
}

function selectToBuy (product:any){
  setSelectedProduct(product)
}


const productList = useMemo(() => data?.data ?? [], [data]);
const categoryList = useMemo(() => data?.categories ?? [], [data])
const productPages = useMemo(() => data?.pagination, [data])
const userFavorite = useMemo(() => data?.myFavorites, [data])
const isSingleProduct = productList.length === 1;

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
const toggleOrder = () => {
  setOrder((current) => current === "asc" ? "desc" : "asc");
  setPage(page)
};

function addToFavorites(productId:string) {
  API.products.addFavorites(productId)
   .then(response => {
      console.log('Item added to cart:', response);
      return queryClient.invalidateQueries({ queryKey: ['products'] });
    }
    )
    .catch(error => {
      console.error('Error adding item to cart:', error);
    });
    const find = productList.find((item)=> item.id === productId)
    showToast({
     kind: "create",
     message: `${find?.name} added to favorites!`,
    });
}

function removeFavorites(productId:string) {
    API.products.removeFavorites(productId).then(response => {
      console.log('Item added to cart:', response);
      return queryClient.invalidateQueries({ queryKey: ['favorites'] });
    }
    )
    .catch(error => {
      console.error('Error adding item to cart:', error);
    });
    const find = productList.find((item)=> item.id === productId)
    showToast({
     kind: "delete",
     message: `${find?.name} removed from favorites!`,
    });
  }

  function changeFavorite(event: React.MouseEvent<HTMLButtonElement>,productId:string) {
    event.preventDefault(); 
    event.stopPropagation()
    if (favoriteProductIds.has(productId)) {
      removeFavorites(productId)
    } else {
      addToFavorites(productId)
    }
  }

const filterOn =
  selectedSearch !== "" ||
  selectedMinPrice !== null ||
  selectedMaxPrice !== null; //// this is when every filter or at least one filter is not empty resulting to show the users how many results where there with that filtering 

function resetFilters() {
  setSearch("");
  setMinPrice(null);
  setMaxPrice(null);
  setPage(1);

  router.replace("/products");
}
const totalPages = productPages?.totalPages ?? 0 
const totalResult = productPages?.total ?? 0
const currentPage = productPages?.page ?? 0
const disableNext = totalPages === page

const iconsCategories = {
  Electronics :{icon:<Cable size={20}/>},
  Clothing :{icon:<Shirt size={20}/>},
  Books :{icon:<Book size={20}/>},
}
type CategoryKey = keyof typeof iconsCategories;
const uniqueCategories = Array.from(new Set(categoryList));
const selectedCategory = uniqueCategories.find((category) => category.id === categoryId);
const selectedCategoryIcon = selectedCategory
  ? iconsCategories[selectedCategory.name as CategoryKey]?.icon
  : null;

const favoriteProductIds = useMemo(
  () => new Set(userFavorite?.map((favorite) => favorite.productId) ?? []),
  [userFavorite],
);
if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

    return ( 
        <>
        <div className="flex items-center justify-between w-full lg:w-auto">
          <div className="flex flex-col items-start gap-1 w-full lg:w-auto">
            <div className="flex items-center bg-foreground text-text w-full lg:w-auto">
            <input type="text" value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search products..." className="border border-border bg-foreground col-span-4 p-2 m-4 w-full lg:w-[350px] text-text focus:outline-0 focus:border-border/70"/>
        <button disabled={search.trim() ===''} onClick={searchProducts} className="bg-text disabled:opacity-50 disabled:cursor-not-allowed text-foreground p-2 m-4 col-span-4 rounded cursor-pointer hover:bg-text-light transition-all duration-300"><em className="block lg:hidden"><Search /></em><p className="hidden lg:block">Search</p></button>
          <button onClick={()=>setOpenFilter(prev => !prev)} className="cursor-pointer lg:hidden"><SlidersHorizontal /></button>
         <AnimatePresence>
          {openFilter && (
            <>
            
              <motion.div
                key="filter-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
                onClick={() => setOpenFilter(false)}
              />

              <motion.aside
                key="filter-panel"
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.3, delay: 0.15, ease: "easeInOut" }}
                className="fixed inset-y-0 left-0 z-[200] flex w-[min(360px,90vw)] flex-col overflow-y-auto border-r border-border bg-background text-text shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-border px-6 py-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-light">Refine results</p>
                    <h2 className="mt-1 text-xl font-bold">Filters</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpenFilter(false)}
                    aria-label="Close filters"
                    className="rounded-lg border border-border bg-foreground p-2 text-text transition-colors hover:bg-text hover:text-background"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="flex-1 space-y-8 px-6 py-6">
                  <div>
                    <h3 className="text-sm font-semibold">Price range</h3>
                    <p className="mt-1 text-sm text-text-light">Set the minimum and maximum price.</p>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <label className="space-y-2 text-sm font-medium">
                        <span>Minimum</span>
                        <input
                          type="number"
                          min="0"
                          value={minPrice ?? ''}
                          onChange={(e)=>setMinPrice(e.target.value ? Number(e.target.value) : null)}
                          placeholder="0"
                          className="w-full rounded-xl mt-1.5 border border-border bg-foreground px-3 py-2.5 text-text outline-none transition focus:border-text focus:ring-2 focus:ring-text/20"
                        />
                      </label>
                      <label className="space-y-2 text-sm font-medium">
                        <span>Maximum</span>
                        <input
                          type="number"
                          min="0"
                          value={maxPrice ?? ''}
                          onChange={(e)=>setMaxPrice(e.target.value ? Number(e.target.value) : null)}
                          placeholder="Any"
                          className="w-full rounded-xl mt-1.5 border border-border bg-foreground px-3 py-2.5 text-text outline-none transition focus:border-text focus:ring-2 focus:ring-text/20"
                        />
                      </label>
                    </div>
                  </div>
                  <div className="">
                    <div className="flex items-center justify-between w-full">
                      <button className={`${sortBy === 'name' ? 'text-background bg-text':' bg-background text-text'} rounded-xl border cursor-pointer border-border bg-foreground p-3 text-sm font-medium  transition-colors hover:border-text`} onClick={()=>setSortBy('name')}>Sort by Name</button>
                      <button className={` ${sortBy === 'price' ? 'text-background bg-text':' bg-background text-text'} rounded-xl border cursor-pointer border-border bg-foreground p-3 text-sm font-medium transition-colors hover:border-text`} onClick={()=>setSortBy('price')}> Sort by Price</button>
                    </div>
                    <h3 className="text-sm font-semibold mt-4">Sort by {sortBy}</h3>
                    <button
                      type="button"
                      onClick={toggleOrder}
                      className="mt-1.5 flex w-full items-center justify-between rounded-xl border border-border bg-foreground p-3 text-sm font-medium text-text transition-colors hover:border-text"
                    >
                      <span>{sortBy === 'name' ? (order === 'asc' ? 'A to Z' : 'Z to A'): (order === 'desc'?'Highest to Lowest':'Lowest to Highest')}</span>
                      { sortBy === 'name' ?(order === 'asc' ? <ArrowUpAZ size={19} /> : <ArrowDownZA size={19} />) : (order === 'asc' ? <ArrowUp10 /> :<ArrowDown10 />)}
                    </button>
                  </div>
                  <div>
                  <div className="">
                    <h3 className="text-sm font-semibold">Categories</h3>
                     <p className="mt-1 text-sm text-text-light">Choose the products based by categories</p>
                    <div className="relative mt-1.5">
                      {selectedCategoryIcon && (
                        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text">
                          {selectedCategoryIcon}
                        </span>
                      )}
                      <select value={categoryId} onChange={(e)=>setCategoryId(e.target.value)} className={`flex w-full items-center justify-between rounded-xl border border-border bg-foreground p-3 text-sm font-medium text-text transition-colors hover:border-text ${selectedCategoryIcon ? 'pl-10' : ''}`}>
                        <option className="bg-background text-text" value="">All</option>
                        {uniqueCategories.map((category) => (
                          <option className="bg-background text-text" key={category.id} value={category.id}>
                            {category.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
                </div>
                

                <div className="space-y-3 border-t border-border bg-foreground/40 px-6 py-5">
                  <button
                    type="button"
                    onClick={() => { searchProducts(); setOpenFilter(false); }}
                    className="w-full rounded-xl bg-text p-3 font-semibold text-background transition-colors hover:bg-text-light"
                  >
                    Apply filters
                  </button>
                  <button
                    type="button"
                    onClick={() => { resetFilters(); setOpenFilter(false); }}
                    className="w-full rounded-xl border border-border bg-background p-3 font-medium text-text transition-colors hover:bg-foreground"
                  >
                    Reset filters
                  </button>
                </div>
              </motion.aside>
            </>
          )}
          </AnimatePresence>
           </div>
          {filterOn && productPages?.total !== 0 && 
          <div className="flex flex-col items-start pl-4 gap-2">
            <p className="text-text-light text-sm ">Search result : <b>{ totalResult}</b>  </p>
            <p className="text-text-light text-sm ">Current page : <b>{currentPage} of {totalPages}</b> </p>
          </div> }
          
          </div>
           <div className="hidden lg:flex items-center gap-4">
            <button 
            onClick={() => setLayoutProducts((prev) => prev === 'grid' ? 'row' : 'grid')}
            data-tooltip-id="my-first-tooltip"
            data-tooltip-place="right"
             data-tooltip-content="Click to change layout" 
             className="hidden lg:block cursor-pointer">
              {layoutProducts ==='grid' ? <LayoutArrowDown/> : <LayoutArrowRight/>}</button>

            <button data-tooltip-id="order"
            data-tooltip-place="right"
             data-tooltip-content="Filter Section" onClick={()=>setOpenFilter(prev => !prev)} className="cursor-pointer hidden lg:block"><SlidersHorizontal /></button>

            <Tooltip id="my-first-tooltip"/>
            <Tooltip id="order"/>
           </div>
        </div>
        <section className={`bg-foreground text-text min-h-screen ${totalResult === 0 ? 'flex flex-col items-center justify-center': isSingleProduct ? 'flex justify-center items-start' : layoutProducts === 'grid' ? 'grid grid-cols-1 sm:grid-cols-1 justify-items-start md:grid-cols-2 lg:grid-cols-4 items-center justify-center' : 'flex flex-col items-center '} transition-all duration-300`}>
           
        {productList.length === 0 ?
         <>
         <span className=" text-primary-dark opacity-70 text-9xl">404</span>
        <section className="flex gap-4 flex-col items-center justify-center text-center">
          
          <h1 className="text-text font-semibold text-4xl mt-4">No products found</h1>
          <p className="text-text-light text-md font-light max-w-md">
            This doesn’t seem to exist in our product catalog yet. Try a different search term or adjust your price filters.
          </p>
          <button className="text-lg flex items-center gap-2 hover:bg-foreground transition-all duration-300 border border-border font-medium bg-background text-text p-2 rounded-lg cursor-pointer" onClick={resetFilters}><RefreshCcw/> Reset Filters</button>
        </section>
        </> :
        productList.map((product:any)=>(
          <div key={product.id} className={`overflow-hidden rounded-xl border border-border hover:border-primary-dark bg-background shadow-sm transition-all duration-300 hover:shadow-md ${isSingleProduct ? 'm-2 w-full max-w-5xl p-4' : layoutProducts === 'grid' ? 'm-2 p-4' : 'm-3 max-w-xl w-full'}`}>
            <Link href={`/products/${product.id}`} className={layoutProducts === 'grid' ? 'block relative' : 'flex flex-col sm:flex-row sm:items-stretch'}>
              <div className={layoutProducts === 'grid' ? '' : ' p-5 sm:p-6'}>
                <div className="relative mb-3 aspect-[4/3] mask-b-from-80% mask-b-to-100% w-full overflow-hidden rounded-lg shadow-lg">
                  <img
                src={product.imageUrl}
                alt={product.name}
                loading="lazy"
                decoding="async"
                className="mb-3 aspect-[4/3] w-full rounded-lg object-cover shadow-lg"
              />
                </div>
                <div className="flex items-end justify-between w-full mt-6">
                  <div className="flex flex-col items-start gap-2">
                  <h2 className="text-xl font-bold">{product.name}</h2>
                <p className=" text-text/75 line-clamp-2 ">{product.description}</p>
                <div className="flex flex-col items-start gap-1">
                  <p className="text-text-lighter font-light text-sm uppercase">Price</p>
                  <span className="text-lg font-bold">${product.price}</span>
                </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 mt-3 w-fit cursor-pointer" onClick={(event) => changeFavorite(event, product.id)}><Heart fill={favoriteProductIds.has(product.id) ? "currentColor" : "none"}/></button>
                 <button onClick={(event) => { event.preventDefault(); event.stopPropagation(); selectToBuy(product); }} className="pointer-events-auto mt-3 w-fit cursor-pointer rounded-lg bg-text p-2.5 text-background transition-all duration-300 hover:bg-text-light"><ShoppingCart size={20}/></button>
                </div>
                </div>
              </div>
              <div className={`flex items-center justify-between ${layoutProducts === 'grid' ? 'mt-4 absolute -top-[7%] -ml-3' : 'border-t border-background/50 shadow-2xl bg-background/50 px-5 py-4 sm:w-56 sm:flex-col sm:items-start sm:justify-center sm:border-l sm:border-t-0 sm:px-6'} `}>
               {layoutProducts === 'grid' ? '':  <span className="text-lg font-bold">${product.price}</span>}
                <span className={`rounded-full px-3 py-1 text-sm font-medium ${product.stock > 0 ? 'bg-green-200 text-green-900' : 'bg-red-200 text-red-900'}`}>
                  {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
            </Link>
            <div className={layoutProducts === 'grid' ? '' : 'border-t  border-border px-5 py-3 sm:px-6 flex items-center gap-2'}>
             {layoutProducts === 'grid' ? '':
             <> 
             <button onClick={() => selectToBuy(product)} className=" mt-3 w-full text-center cursor-pointer rounded-md bg-text p-2 text-background transition-all duration-300 text-sm gap-4 hover:bg-text-light flex items-center justify-center"> <ShoppingCart/>Add To Cart</button>
               <a href={`/products/${product.id}`} className="bg-background border border-border mt-3 w-full text-center text-text rounded-md p-2">More Info</a>
            </>
              } 
            </div>
            
          </div>
        ))}
        
        <AnimatePresence mode="wait">
          {selectedProduct && <>
       <motion.div
        initial={{opacity:0}}
        animate={{opacity:1}}
        exit={{opacity:0}}
        transition={{duration:0.15,ease:'easeInOut'}}
        onClick={()=>setSelectedProduct(null)} className="fixed inset-0 z-10 bg-black/60 backdrop-blur-sm"></motion.div>
          <div className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{opacity:0,y:-10,scale:0.98}}
              animate={{opacity:1,y:0,scale:1}}
              exit={{opacity:0,y:-10,scale:0.98}}
              transition={{duration:0.3,delay:0.15,ease:'easeInOut'}}
              className="pointer-events-auto w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-background p-6 text-text shadow-2xl sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.2em] text-text-light">Add to cart</p>
                  <h2 className="mt-1 text-2xl font-bold">{selectedProduct.name}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="rounded-lg border cursor-pointer border-border bg-foreground p-2 text-sm text-text transition-colors hover:bg-text hover:text-background"
                >
                  <X />
                </button>
              </div>

              <p className="mt-5 rounded-xl bg-foreground/70 p-4 text-sm leading-6 text-text-light">
                {selectedProduct.description}
              </p>

              <div className="mt-5 flex items-center justify-between gap-4">
                <span className="text-2xl font-bold">${selectedProduct.price}</span>
                <span className={`rounded-full px-3 py-1.5 text-sm font-medium ${selectedProduct.stock > 0 ? 'bg-green-200 text-green-900' : 'bg-red-200 text-red-900'}`}>
                  {selectedProduct.stock} in stock
                </span>
              </div>

              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const quantity = Number(formData.get('quantity'));
                buyNow(selectedProduct.id, quantity);
                showToast({
                  kind: "create",
                  message: `${selectedProduct.name} added to cart successfully!`,
                });
                setSelectedProduct(null);
              }} className="mt-6 space-y-4">
                <label htmlFor="quantity" className="block text-sm font-medium text-text">
                  Quantity
                </label>
                <input
                  id="quantity"
                  type="number"
                  name="quantity"
                  min="1"
                  max={selectedProduct.stock}
                  defaultValue="1"
                  className="w-full rounded-xl border border-border bg-foreground px-4 py-3 text-text outline-none transition focus:border-text focus:ring-2 focus:ring-text/20"
                />
                <button type="submit" disabled={selectedProduct.stock < 1} className="w-full cursor-pointer rounded-xl bg-text p-3 font-semibold text-background transition-all hover:bg-text-light disabled:cursor-not-allowed disabled:opacity-50">
                  {selectedProduct.stock > 0 ? 'Buy Now' : 'Out of Stock'}
                </button>
              </form>
            </motion.div>
          </div>
        </>}
        </AnimatePresence>
        <Toast/>
       
        </section>
         <div className="flex items-center gap-4 w-full justify-center pb-4">
          <button onClick={()=>setPage(page - 1)} disabled={page === 1} className="disabled:opacity-50 disabled:cursor-not-allowed text-text bg-foreground border border-border p-2 rounded-lg cursor-pointer hover:bg-background/80 transition-all duration-300"><ArrowLeft/></button>
          <button onClick={()=>setPage(page + 1)} disabled={disableNext} className="disabled:opacity-50 disabled:cursor-not-allowed text-text bg-foreground border border-border p-2 rounded-lg cursor-pointer hover:bg-background/80 transition-all duration-300"><ArrowRight/></button>
        </div>
        </>
     );
}
 
 
export default function Page (){
  const [queryClient] = useState(() => new QueryClient());

  return(
    <QueryClientProvider client={queryClient}>
      <Products />
    </QueryClientProvider>
  )
}
