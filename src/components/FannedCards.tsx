"use client";

import { motion } from "framer-motion";
import { Heart, MessageCircle, Send, Bookmark } from "lucide-react";

const posts = [
    {
        id: 1,
        name: "Son Heung-min",
        handle: "@son_hm",
        location: "Busan, South-Korea",
        avatar: "https://i.pravatar.cc/150?u=1",
        image: "https://images.unsplash.com/photo-1544568100-847a948585b9",
    },
    {
        id: 2,
        name: "Lucas Vázquez",
        handle: "@lucasv",
        location: "Ghent, Belgium",
        avatar: "https://i.pravatar.cc/150?u=2",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb",
    },
    {
        id: 3,
        name: "Kazuyoshi Miura",
        handle: "@kazu_m",
        location: "Tokyo, Japan",
        avatar: "https://i.pravatar.cc/150?u=3",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
    },
];

export default function FeatureCards() {
    return (
        // REMOVED overflow-hidden so the absolute positioned cards don't get clipped
        <div className="relative min-h-[900px] lg:h-[750px] w-full flex items-center justify-center py-16 bg-[#04423f]">
            
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#0f4c42_0%,_transparent_70%)] pointer-events-none" />

            <div className="relative w-full max-w-6xl flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-0 px-4">
                {posts.map((post, i) => (
                    <motion.div
                        key={post.id}
                        className="w-full sm:w-[320px] bg-white rounded-2xl p-4 shadow-[0_20px_40px_rgba(0,0,0,0.3)] flex flex-col border border-white/10 lg:absolute"
                        initial={{ rotate: 0, x: 0, y: 100, opacity: 0 }}
                        whileInView={{
                            rotate: typeof window !== "undefined" && window.innerWidth >= 1024 ? (i - 1) * 8 : 0,
                            // Reduced offset to 340 (from 380) to prevent clipping on wider screens
                            x: typeof window !== "undefined" && window.innerWidth >= 1024 ? (i - 1) * 340 : 0,
                            y: typeof window !== "undefined" && window.innerWidth >= 1024 ? (i === 1 ? -40 : 40) : 0,
                            opacity: 1
                        }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{
                            type: "spring",
                            stiffness: 70,
                            damping: 22,
                            delay: i * 0.15
                        }}
                        style={{ zIndex: i === 1 ? 20 : 10 }}
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <img src={post.avatar} alt={post.name} className="w-10 h-10 rounded-full object-cover" />
                            <div className="flex flex-col">
                                <span className="text-sm font-bold text-black">{post.name}</span>
                                <span className="text-[10px] text-gray-500">{post.location}</span>
                            </div>
                        </div>

                        <div className="w-full aspect-square bg-gray-100 rounded-xl overflow-hidden mb-4">
                            <img src={post.image} alt="Post content" className="w-full h-full object-cover" />
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 text-black">
                                <Heart className="w-6 h-6 hover:text-red-500 cursor-pointer transition-colors" />
                                <MessageCircle className="w-6 h-6 hover:text-gray-600 cursor-pointer transition-colors" />
                                <Send className="w-6 h-6 hover:text-gray-600 cursor-pointer transition-colors" />
                            </div>
                            <Bookmark className="w-6 h-6 text-black cursor-pointer" />
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}