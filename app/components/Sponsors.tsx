'use client'
import { motion } from "motion/react";
import {
    Apple,
    Briefcase,
    Camera,
    Globe,
    Heart,
    Monitor,
    Rocket,
    Sparkles,
    Star,
    Wallet,
} from "lucide-react";

const Sponsors = () => {
    const firstRowIcons = [Apple, Globe, Monitor, Briefcase, Sparkles];
    const secondRowIcons = [Star, Heart, Camera, Rocket, Wallet];

    //// double the rows of icons for the animation 

     const firstDouble = [...firstRowIcons,...firstRowIcons]
     const secondDouble = [...secondRowIcons,...secondRowIcons]

    return (
        <section className="site-container grid grid-cols-1 items-center gap-12 overflow-hidden py-20 md:grid-cols-2 md:gap-20">
            <div className="grid1 flex max-w-xl flex-col items-start gap-4">
                <h1 className="text-text text-5xl text-balance font-medium">
Works with the tools you already use.</h1>
                <p className="text-text-light text-balance text-lg font-base">Connect your stack in one click. Verity plugs into 100+ apps — and an open API for everything else.</p>
            </div>
            <div className="grid2 flex min-w-0 w-full max-w-2xl flex-col mask-x-from-70% mask-x-to-100% items-start ">
                {[firstDouble, secondDouble].map((row, rowIndex) => (
                <motion.div
                initial={{x:0}}
                animate={{ x:rowIndex === 0 ? ["0%", "-50%"]  : ["-50%", "0%"]}}
                    transition={{
                    duration: rowIndex === 0 ? 18 : 22,
                    ease: "linear",
                    repeat: Infinity,
                    }}
                
                key={rowIndex} className="flex items-center justify-center gap-8">
                    {row.map((Icon, iconIndex) => (
                        <Icon key={iconIndex} aria-hidden="true" className="h-18 w-18" />
                    ))}
                </motion.div>
            ))}
            </div>
        </section>
    );
};

export default Sponsors;
