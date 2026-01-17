"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BarChart2, Plus, Users, User } from "lucide-react";

const navItems = [
    { icon: Home, label: "Home", href: "/" },
    { icon: BarChart2, label: "Stats", href: "/stats" },
    { icon: null, label: "Add", href: "/add" }, // Placeholder for central button
    { icon: Users, label: "Community", href: "/community" },
    { icon: User, label: "Profile", href: "/profile" },
];

export default function BottomNav() {
    const pathname = usePathname();

    return (
        <nav className="fixed bottom-0 left-0 right-0 flex justify-center pb-8 px-6 pointer-events-none z-50">
            <div className="w-full max-w-md bg-card/80 backdrop-blur-2xl border border-white/5 rounded-[2.5rem] px-6 py-4 flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.5)] pointer-events-auto">
                {navItems.map((item, index) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    if (index === 2) {
                        return (
                            <Link
                                key="fab"
                                href="/add"
                                className="bg-primary hover:bg-primary/90 hover:scale-110 active:scale-95 transition-all p-5 rounded-full -mt-16 shadow-xl shadow-primary/30 flex items-center justify-center text-white border-4 border-background"
                                aria-label="Add new entry"
                            >
                                <Plus size={28} strokeWidth={3} />
                            </Link>
                        );
                    }

                    if (!Icon) return null;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex flex-col items-center gap-1 transition-all group ${isActive ? "text-primary scale-110" : "text-foreground/30 hover:text-foreground/60"
                                }`}
                        >
                            <Icon size={26} strokeWidth={isActive ? 2.5 : 2} className="transition-transform group-hover:-translate-y-0.5" />
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
