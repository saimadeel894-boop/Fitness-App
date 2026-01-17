import React from 'react';

/**
 * DailyActivity component showing progress towards current daily goal.
 * High-contrast design for main dashboard focus.
 */
const DailyActivity = () => {
    return (
        <div className="bg-foreground text-background p-6 rounded-4xl flex items-center gap-6 relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
            {/* Background Decorative Element */}
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-colors"></div>

            {/* Progress Ring */}
            <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
                <svg className="w-full h-full -rotate-90">
                    <circle
                        cx="48" cy="48" r="40"
                        fill="transparent"
                        stroke="currentColor"
                        strokeOpacity="0.1"
                        strokeWidth="10"
                    />
                    <circle
                        cx="48" cy="48" r="40"
                        fill="transparent"
                        stroke="#FF814B"
                        strokeWidth="10"
                        strokeDasharray="251.2"
                        strokeDashoffset="62.8" // 75% calculation: (1 - 0.75) * (2 * PI * 40)
                        strokeLinecap="round"
                        className="drop-shadow-[0_0_8px_rgba(255,129,75,0.4)]"
                    />
                </svg>
                <div className="absolute flex flex-col items-center">
                    <span className="text-xl font-black">75%</span>
                </div>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-1 z-10">
                <h2 className="text-xl font-black leading-tight tracking-tight">Daily Activity</h2>
                <p className="text-xs opacity-60 font-bold uppercase tracking-wide">1h 45m remaining</p>
                <div className="mt-2 text-[10px] font-black px-4 py-1.5 bg-background text-foreground rounded-full w-fit uppercase tracking-wider">
                    450 / 600 kcal
                </div>
            </div>
        </div>
    );
};

export default DailyActivity;
