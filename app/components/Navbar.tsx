'use client'
import { API } from "../api";
import { useRouter,usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useState,useEffect } from "react";
import { Menu, ShoppingCart,ShoppingBag, User, X, Moon, Sun } from "lucide-react";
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
      { title: 'Home', href: '/' },
      { title: 'Products', href: '/products' },
      { title: 'Blogs', href: '/blogs' },
      { title: 'Profile', href: '/profile' },
      
    ]
    function handleClick() {
      setMenu(prev => !prev);
    }

    return (
      <div className="relative flex w-full items-center justify-center p-4 text-text">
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
          animate={{
            height: menu ? 300 : 52,
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          aria-label="Main navigation"
          className={`fixed inset-x-4 top-0 z-[100] mx-auto flex ${isScrolled ? 'max-w-[1440px]':'max-w-full'} flex-col overflow-hidden  ${isScrolled !== false ? 'border-b':''}  border-border bg-foreground p-1 text-md font-light text-text ${isScrolled ? 'shadow-lg' : ''} transition-all duration-500`}
        >
          <div className="flex min-h-[40px] w-full items-center gap-2">
            <Link href="/" aria-label="Carve Goods home" onClick={() => setMenu(false)} className="shrink-0 p-2">
              <svg width="24" height="auto" viewBox="0 0 50 39" fill="none" xmlns="http://www.w3.org/2000/svg" className="fill-text">
                <path d="M16.4992 2H37.5808L22.0816 24.9729H1L16.4992 2Z" />
                <path d="M17.4224 27.102L11.4192 36H33.5008L49 13.0272H32.7024L23.2064 27.102H17.4224Z" />
              </svg>
            </Link>

            <motion.div
              variants={wrapperVariant}
              initial="initial"
              animate="animate"
              className="hidden flex-1 items-center gap-1 lg:flex"
            >
              {navItems.map((item) => (
                <motion.div key={item.href} variants={childVariant}>
                  <Link
                    href={item.href}
                    onClick={() => setMenu(false)}
                    className="rounded-lg p-2 transition-colors duration-300 hover:bg-background"
                  >
                    {item.title}
                  </Link>
                </motion.div>
              ))}
            </motion.div>
              <button onClick={changeTheme} className=""> {theme === 'light' ? <Moon size={20}/> :<Sun size={20}/>}</button>
            {isHome && (
              <Link
                href="/login"
                className="hidden items-center gap-2 rounded-lg   p-2 font-semibold text-text transition-colors duration-300 hover:bg-text-light lg:flex"
              >
                <User size={18} />
                Log In
              </Link>
            )}

            {pathname !== '/' && pathname !== '/login' && (
              <div className="ml-auto flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={getCart}
                  aria-label="Open shopping cart"
                  aria-expanded={openCart}
                  className="rounded-lg bg-foreground p-2 text-text transition-colors hover:bg-background"
                >
                  <ShoppingCart size={20} />
                </button>
                <Link
                  href="/order"
                  aria-label="View orders"
                  className="rounded-lg bg-foreground p-2 text-text transition-colors hover:bg-background"
                >
                  <ShoppingBag size={20} />
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-lg p-2 font-medium text-text transition-colors hover:bg-background"
                >
                  Log Out
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={handleClick}
              aria-label={menu ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menu}
              className="ml-auto rounded-lg p-2 transition-colors hover:bg-background lg:hidden"
            >
              {menu ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          <AnimatePresence initial={false}>
            {menu && (
              <motion.div
                key="mobile-menu"
                variants={wrapperVariant}
                initial="initial"
                animate="animate"
                exit={{ opacity: 0, y: -10 }}
                className="absolute inset-x-6 top-20 flex flex-col items-start gap-5 pb-6 lg:hidden"
              >
                {navItems.map((item) => (
                  <motion.div key={item.href} variants={childVariant}>
                    <Link
                      href={item.href}
                      onClick={() => setMenu(false)}
                      className="text-lg transition-colors duration-300 hover:text-text-light"
                    >
                      {item.title}
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      </div>
    );
}
 
export default Navbar;
