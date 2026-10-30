'use client'
import { API } from "../api";
import { useRouter,usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useState,useEffect } from "react";
import { Menu, ShoppingCart,ShoppingBag, User, X, Moon, Sun,House,ShoppingBasket,Waypoints,TableOfContents, Heart, MenuIcon, LogOut, User2, Slash, LogOutIcon } from "lucide-react";
import Link from "next/link";
import { useTheme } from "../hooks/useTheme";

type CartItem = {
  id: string | number;
  productId: string;
  quantity: number;
  product: {
    name: string;
    price?: number;
  };
};

const Navbar = () => {
    const router = useRouter();
    const pathname = usePathname();
    const [menu,setMenu]=useState(false)
    const [settings,setSettings]=useState(false)////menu after the user is logged in 
     const [isScrolled, setIsScrolled] = useState(false); ///the state is used when the users scrolls to change value for UI conditional rendering 
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [openCart,setOpenCart]=useState(false)
    
  const theme = useTheme((state) => state.theme);
const changeTheme = useTheme((state) => state.changeTheme);
useEffect(() => {
  document.documentElement.classList.toggle("dark", theme === "dark");
}, [theme]);

     useEffect(() => {
        const handleScroll = () => {
          const nextIsScrolled = window.scrollY > 22;

          setIsScrolled(nextIsScrolled);
          if (!nextIsScrolled) setMenu(false);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    
    function handleLogout(){
        API.pending_user.logOut().then((response) => {
            console.log("Logged out successfully:", response);
            router.push('/');
        }).catch((error) => {
            console.error("Error logging out:", error);
        });
        setSettings(false)
    }
    
    
function getCart (){
    API.products.getCartItems().then((response) => {
          setCartItems(response.cart ?? []);
        setOpenCart(prev => !prev)
    }).catch((error) => {
        console.error("Error fetching cart items:", error);
    });
}

function updateQuantity (productId:string,quantity:number){
  return API.products.updateQuantity(productId,quantity).then((response) => {
    console.log("Quantity updated successfully:", response);
    getCart();
  }).catch((error) => {
    console.error("Error updating quantity:", error);
  });
}

function removeProduct (productId:string){
  return API.products.removeProduct(productId).then((response) => {
    console.log("Product removed successfully:", response);
    getCart();
  }).catch((error) => {
    console.error("Error removing product:", error);
  });
}

const orderNow = ()=>{
  API.products.orderNow().then(response=>{
    console.log('Order placed successfully:', response);
  }).catch(() =>{
    console.log("Error ordering now ")
  })
}

  const wrapperVariant = {
    initial: { opacity: 0, y: 16 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.12 ,delay:0.3},
    },
  }

  const childVariant = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
  }

    const isHome = pathname === '/';
    const navItems = [
      { title: 'Home', href: '/' ,icon:<House />,description:'Get back to the beginning of the page where you started'},
      { title: 'Products', href: '/products',icon:<ShoppingBasket />,description:'Show our fast access to the products area' },
      { title: 'Our Work', href: '#our-work',icon:<Waypoints />,description:'Check our work as Carve Goods , everything you need to know ' },
      { title: 'Faq', href: '#faq',icon:<TableOfContents />,description:'Frequent questions and fast answers are here' },
      
    ]
    function handleClick() {
      setMenu(prev => !prev);
    }

    const favoriteURL = pathname === '/favorites'
    const orderURL = pathname === '/order'
    

    return (
      <div className={` ${pathname === '/admin/dashboard'?'hidden':''} relative flex w-full items-center justify-center  p-4 text-text`}>
        {openCart && (
          <div className="absolute right-4 top-16 z-[110] max-h-[70vh] w-[min(360px,calc(100vw-2rem))] overflow-y-auto rounded-xl border border-border bg-foreground p-4 text-text shadow-xl">
            <h2 className="mb-2 text-lg font-bold">Cart Items</h2>
            {cartItems.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              <ul className="space-y-2 p-1">
                {cartItems.map((item) => (
                  <li className="flex flex-col items-start gap-2 rounded-lg border border-border p-2" key={item.id}>
                    <span>{item.product.name}</span>
                    <div className="flex flex-col items-start gap-1">
                      <span>Quantity: {item.quantity}</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label={`Increase ${item.product.name} quantity`}
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        >
                          + 1
                        </button>
                        <button
                          type="button"
                          aria-label={`Decrease ${item.product.name} quantity`}
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        >
                          - 1
                        </button>
                      </div>
                    </div>
                    {item.product.price && <span>Price: ${item.product.price}</span>}
                    <button
                      type="button"
                      className="rounded bg-red-500 p-2 text-white"
                      onClick={() => removeProduct(item.productId)}
                    >
                      Remove from Cart
                    </button>
                    <button
                      type="button"
                      onClick={orderNow}
                      className="cursor-pointer rounded-sm bg-green-500 p-2 text-white"
                    >
                      Buy Now
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <button
              type="button"
              onClick={() => setOpenCart(false)}
              className="mt-2 rounded bg-text p-2 text-background"
            >
              Close
            </button>
          </div>
        )}

        <motion.nav
          initial={false}
          animate={{ height: menu ? 650 : 52 }}
          transition={{
            duration: 0.22,
            ease: "easeOut",
          }}
          aria-label="Main navigation"
          className={`fixed inset-x-4 top-0 z-[100] mx-auto flex ${isScrolled ? 'max-w-[1440px]':'max-w-full'} flex-col ${isScrolled !== false ? 'border-b':''}  border-border bg-foreground p-1 text-md font-light text-text ${isScrolled ? 'shadow-lg' : ''} transition-all duration-500`}
        >
          <div className={`flex min-h-[40px] w-full items-center  gap-2`}>
            <Link href="/" aria-label="Carve Goods home" onClick={() => setMenu(false)} className="shrink-0 p-2 flex items-center gap-1">
              <svg width="30" height="auto" viewBox="0 0 50 39" fill="none" xmlns="http://www.w3.org/2000/svg" className="fill-text">
                <path d="M16.4992 2H37.5808L22.0816 24.9729H1L16.4992 2Z" />
                <path d="M17.4224 27.102L11.4192 36H33.5008L49 13.0272H32.7024L23.2064 27.102H17.4224Z" />
              </svg>
              <h3 className="text-sm font-medium text-text uppercase">Carve Goods</h3>  
            </Link>
             
            <motion.div
              variants={wrapperVariant}
              initial="initial"
              animate="animate"
              className={`"hidden ${pathname !== '/' ? 'hidden':'hidden lg:flex'} flex-1  items-center gap-1 "`}
            >
              {navItems.map((item) => (
                <motion.div key={item.href} variants={childVariant}>
                  <Link
                    href={item.href}
                    prefetch={item.href === '/products' ? false : undefined}
                    onClick={() => setMenu(false)}
                    className="rounded-lg p-2 transition-colors duration-300 hover:bg-background"
                  >
                    {item.title}
                  </Link>
                </motion.div>
              ))}
            </motion.div>
              <button onClick={changeTheme} className={`${pathname !== '/'? 'hidden' : 'hidden lg:block'} `}> {theme === 'light' ? <Moon size={20}/> :<Sun size={20}/>}</button>
            {isHome && (
              <Link
                href="/login"
                className="hidden items-center gap-2 rounded-lg   p-2 font-semibold text-text transition-colors duration-300 hover:bg-text-light lg:flex"
              >
                <User size={18} />
                Log In
              </Link>
            )}
            
            {pathname !== '/' && pathname !== '/login' && !pathname.includes('/admin')  && (
              <div className="relative ml-auto flex items-center justify-end gap-2">
                <button onClick={()=>setSettings(prev => !prev)} className=" cursor-pointer p-2 rounded-lg bg-background text-text"><User2/></button>
                {settings && 
                <AnimatePresence mode="wait">
  <motion.section
    initial={{ opacity: 0, y: -8, scale: 0.96 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: -8, scale: 0.96 }}
    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    className="absolute right-0  top-full mt-2 z-[100] min-w-48 overflow-hidden rounded-xl border border-border/50 bg-background p-1.5 shadow-xl backdrop-blur-md flex flex-col items-start gap-0.5 text-sm font-medium text-foreground"
  >
    <Link
    onClick={()=>setSettings(false)}
      href="/favorites"
      className={`w-fit ${favoriteURL ? 'text-primary-dark':'text-muted-foreground'} transition-all duration-200 rounded-lg flex items-center gap-3 px-3 py-2  transition-colors hover:bg-muted hover:text-primary-dark`}
    >
      <Heart size={18}  />
      <span>Favorites</span>
    </Link>

    <button
      type="button"
      onClick={getCart}
      aria-label="Open shopping cart"
      aria-expanded={openCart}
      className="w-fit rounded-lg flex items-center gap-3 px-3 py-2 text-muted-foreground transition-all duration-200 transition-colors hover:bg-muted hover:text-primary-dark cursor-pointer text-left"
    >
      <ShoppingCart size={18}  />
      <span>Cart</span>
    </button>

    <Link
      href="/order"
      onClick={()=>setSettings(false)}
      aria-label="View orders"
      className={`w-fit rounded-lg flex items-center gap-3 px-3 transition-all duration-200 py-2 ${orderURL ? 'text-primary-dark':'text-muted-foreground'}  transition-colors hover:bg-muted hover:text-primary-dark`}
    >
      <ShoppingBag size={18}  />
      <span >Ordered Products</span>
    </Link>
    <div className="mb-4 h-4 w-full rounded-lg px-3 py-2 transition-colors cursor-pointer">
       <button onClick={changeTheme} className="text-muted-foreground transition-all duration-200  hover:text-primary-dark flex  cursor-pointer items-center gap-1" > {theme === 'light' ? <Moon size={20}/> :<Sun size={20}/>}{theme === 'light'?'Dark Mode':'Light Mode'}</button>
    </div>
    <div className="w-full my-1 h-[1px] bg-border/40" />

    <button
      type="button"
      onClick={handleLogout}
      className="w-full rounded-lg flex items-center gap-3 px-3 py-2 text-red-500 transition-colors hover:bg-red-500/10 cursor-pointer text-left"
    >
      <LogOut size={18} />
      <span>Log Out</span>
    </button>
  </motion.section>
</AnimatePresence>
                }
              </div>
            )}

            {pathname !== '/' ? '' :
            <button
              type="button"
              onClick={handleClick}
              aria-label={menu ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menu}
              className="ml-auto  rounded-lg p-2 transition-colors hover:bg-background lg:hidden"
            >
              {menu ? <X size={22} /> : <Menu size={22} />}
            </button>
            }
          </div>

          <AnimatePresence initial={false}>
  {menu && (
    <motion.div
      key="mobile-menu"
      variants={wrapperVariant}
      initial="initial"
      animate="animate"
      exit={{ opacity: 0, y: -10 }}
      className="absolute inset-x-6 top-20 z-20 flex flex-col gap-4 pb-8 lg:hidden"
    >
      {navItems.map((item) => (
        <motion.div
          key={item.href}
          variants={childVariant}
          className="w-full"
        >
          <Link
            href={item.href}
            onClick={() => setMenu(false)}
            className="group flex items-center w-fit gap-3 transition-transform duration-200 hover:translate-x-1"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-dark/10 text-primary-dark transition-colors duration-200 group-hover:bg-primary-dark group-hover:text-background">
              {item.icon}
            </span>

            <div className="flex flex-col items-start gap-1">
              <h2 className="text-lg font-medium tracking-tight transition-colors duration-200 group-hover:text-primary-dark">
                {item.title}
              </h2>

              <p className="text-xs sm:text-sm font-light leading-snug text-text-lighter">
                {item.description}
              </p>
            </div>
          </Link>
          
        </motion.div>
      ))}
        <Link
          href="/login"
          onClick={() => setMenu(false)}
          className="group flex w-full items-center gap-3 rounded-2xl border border-primary-light/25 bg-primary-light/5 p-3 transition-all duration-200 hover:translate-x-1 hover:border-primary-light/50 hover:bg-primary-light/10 hover:shadow-md"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-light text-background transition-transform duration-200 group-hover:scale-105">
            <User2 />
          </span>
          <div className="flex flex-1 flex-col items-start gap-1">
            <div className="flex w-full items-center justify-between gap-2">
              <h2 className="text-lg font-medium tracking-tight transition-colors duration-200 group-hover:text-primary-dark">
                Log In
              </h2>
              <span className="rounded-full bg-primary-light/15 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-primary-dark">
                Account
              </span>
            </div>

            <p className="text-xs sm:text-sm font-light leading-snug text-text-lighter">
              Create or Log In with an account to check all our products and our feature
            </p>
          </div>
        </Link>
      <motion.div
        variants={childVariant}
        className="mt-2 flex w-full max-w-md items-center justify-between gap-4 border-t border-text/10 pt-4"
      >
        <div className="flex flex-col items-start gap-1">
          <h3 className="text-base font-medium text-text">Theme</h3>

          <p className="max-w-[220px] text-xs font-light leading-relaxed text-text-lighter">
            Choose your interface preference
          </p>
        </div>

        <button
          type="button"
          onClick={changeTheme}
          className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-text px-3 py-2 text-sm font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
        >
          {theme === "light" ? "Dark Mode" : "Light Mode"}
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </button>
      </motion.div>

      
    </motion.div>
  )}
</AnimatePresence>
        </motion.nav>
      </div>
    );
}
 
export default Navbar;
