'use client'
import { motion } from "motion/react";

const Products = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const childrenVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 1 },
    },
  };

  const categories = [
  {
    id: "01",
    title: "Make",
    description: "Tools for sketching, thinking, and turning ideas into something real.",
    products: ["Sketchbooks", "Print Sets", "Desk Tools"],
  },
  {
    id: "02",
    title: "Dwell",
    description: "Simple objects that bring warmth and character to everyday spaces.",
    products: ["Ceramics", "Vessels", "Textiles"],
  },
  {
    id: "03",
    title: "Carry",
    description: "Small, useful goods designed to move naturally through your day.",
    products: ["Tote Bags", "Keychains", "Everyday Accessories"],
  },
];


    return ( 
        <section className=" grid items-center gap-12 py-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
      <div className="flex w-full flex-col items-start gap-4">
        <motion.div initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{duration:0.3,ease:'linear'}}
        viewport={{once:true,amount:0.3}} className="flex items-center gap-4">
                  <span className="text-sm uppercase text-background font-light p-2 rounded-full bg-text">
                 <svg width="24" height="auto" viewBox="0 0 50 39" fill="none" xmlns="http://www.w3.org/2000/svg" className=" fill-neutral-50"><path d="M16.4992 2H37.5808L22.0816 24.9729H1L16.4992 2Z" stopColor="#000000"></path><path d="M17.4224 27.102L11.4192 36H33.5008L49 13.0271H32.7024L23.2064 27.102H17.4224Z" stop-color="#000000"></path></svg>
                </span>
                <p className="text-sm uppercase  font-light">Creative Goods</p>
                </motion.div>
                <motion.h1
                 initial={{opacity:0}}
                 whileInView={{opacity:1}}
                 transition={{duration:0.3,ease:'linear',delay:0.15}}
                 viewport={{once:true,amount:0.3}}
                className="text-5xl font-medium tracking-tighter text-text text-balance sm:text-7xl lg:text-8xl">The Goods we offer</motion.h1>
                <motion.p 
                 initial={{opacity:0}}
                 whileInView={{opacity:1}}
                 transition={{duration:0.3,ease:'linear',delay:0.15}}
                 viewport={{once:true,amount:0.3}}
                className="text-text-light text-sm font-light max-w-3xl text-balance">Here are some categories the products or goods we offer , there are 10+ categories and 100+ products for each category</motion.p>
      </div>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{once:true,amount:0.3}}
        className="flex w-full min-w-0 flex-col items-start gap-4"
      >
        {categories.map((items)=>(
          <motion.div variants={childrenVariants} className="group grid w-full gap-4 rounded-lg border-b border-border bg-transparent p-4 transition-all duration-500 ease-in-out hover:border-primary-dark/70 hover:bg-linear-to-tr from-background via-foreground to-foreground sm:grid-cols-[4rem_minmax(8rem,0.5fr)_minmax(0,1fr)] sm:items-center" key={items.id}>
            <span className="text-transparent whitespace-nowrap transition-all duration-500 group-hover:translate-x-1.5 group-hover:text-primary-dark/70 group-hover:[-webkit-text-stroke-color:var(--color-primary-dark)]" style={{ WebkitTextStroke: '1px var(--color-text)'}}>{items.id}</span>
            <h1 className="text-text text-lg font-semibold">{items.title}</h1>
            <div className="flex min-w-0 flex-col items-start gap-4">
              <p className="text-text-light text-sm font-normal">{items.description}</p>
              <div className="flex flex-wrap items-center gap-2">
                {items.products.map((item)=>(
                  <span key={item} className="rounded-lg border border-primary-dark/70 p-1.5 text-xs font-light uppercase text-text-lighter">{item}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
     );
}
 
export default Products;
