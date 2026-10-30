import { motion } from "motion/react";

const Products = () => {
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
    <section className="grid w-full min-w-0 items-center gap-6 py-6 sm:gap-8 sm:py-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 lg:py-12">
      <div className="flex w-full min-w-0 flex-col items-start gap-3 sm:gap-4">
        <motion.div
        initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{duration:0.3,ease:'linear'}}
        viewport={{once:true,amount:0.3}}
        className="flex items-center gap-4">
          <span className="rounded-full bg-text p-2 text-sm font-light uppercase text-foreground">
            <svg
              width="24"
              height="auto"
              viewBox="0 0 50 39"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="fill-foreground"
            >
              <path d="M16.4992 2H37.5808L22.0816 24.9729H1L16.4992 2Z" />
              <path d="M17.4224 27.102L11.4192 36H33.5008L49 13.0271H32.7024L23.2064 27.102H17.4224Z" />
            </svg>
          </span>
          <p className="text-sm font-light uppercase">Carve Goods</p>
        </motion.div>
        <motion.h2 
        initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{duration:0.3,delay:0.15,ease:'linear'}}
        viewport={{once:true,amount:0.3}}
        className="text-4xl font-medium tracking-tighter text-balance text-text sm:text-6xl lg:text-8xl">
          The Goods we offer
        </motion.h2>
        <motion.p 
        initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{duration:0.3,delay:0.25,ease:'linear'}}
        viewport={{once:true,amount:0.3}}
        className="max-w-3xl text-sm font-light text-balance text-text-light">
          Here are some categories the products or goods we offer, with 10+ categories and 100+ products for each category.
        </motion.p>
      </div>
      <div className="flex w-full min-w-0 flex-col items-start gap-3 sm:gap-4">
        {categories.map((items) => (
          <motion.div
           initial={{opacity:0}}
          whileInView={{opacity:1}}
          transition={{duration:0.3,delay:0.35,ease:'linear'}}
          viewport={{once:true,amount:0.3}}
            className="group relative grid w-full grid-cols-[2rem_minmax(0,1fr)] gap-x-3 gap-y-2 overflow-hidden rounded-xl border-b border-border/60 bg-transparent p-4 transition-all duration-500 ease-in-out hover:border-primary/60 sm:grid-cols-[4rem_minmax(8rem,0.5fr)_minmax(0,1fr)] sm:items-center sm:gap-4 sm:p-5"
            key={items.id}
          >
            <span
              className="z-40 whitespace-nowrap transition-all duration-500 group-hover:translate-x-1.5 group-hover:text-primary"
              style={{ WebkitTextStroke: '1px var(--color-text)' }}
            >
              {items.id}
            </span>

            <h3 className="z-40 text-lg font-semibold text-text">
              {items.title}
            </h3>

            <div className="col-start-2 z-40 flex min-w-0 flex-col items-start gap-2 sm:col-start-auto sm:gap-3">
              <p className="text-sm font-normal text-muted-foreground">
                {items.description}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {items.products.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-border/80 bg-muted/50 px-2 py-1 text-xs font-medium uppercase text-muted-foreground transition-colors group-hover:border-primary/40"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="pointer-events-none absolute -bottom-8 right-12 z-10 h-28 w-48 translate-y-16 rotate-12 rounded-full bg-primary-dark/15 opacity-0 blur-2xl transition-all duration-700 ease-out group-hover:translate-y-4 group-hover:opacity-100" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
 
export default Products;
