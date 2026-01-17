import { Bell, Heart, Moon, Droplets, Flame, TrendingUp } from "lucide-react";
import DailyActivity from "@/components/DailyActivity";
import DashboardCard from "@/components/DashboardCard";

export default function Home() {
  return (
    <div className="space-y-8 animate-in fade-in duration-1000">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-primary/60 border-2 border-white/10 flex items-center justify-center shadow-lg">
            <span className="text-white font-black text-xl italic">A</span>
          </div>
          <div>
            <h1 className="text-[10px] font-black text-foreground/40 uppercase tracking-[0.2em]">Welcome back</h1>
            <p className="text-xl font-black tracking-tight">Alex Johnson</p>
          </div>
        </div>
        <button className="relative p-3 bg-card rounded-2xl border border-white/5 hover:bg-card/80 transition-all hover:scale-105 active:scale-95 shadow-lg">
          <Bell size={22} className="text-foreground/70" />
          <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-primary rounded-full border-2 border-card"></span>
        </button>
      </header>

      {/* Main Feature Card */}
      <DailyActivity />

      {/* Metrics Grid */}
      <section className="grid grid-cols-2 gap-5">
        <DashboardCard
          title="Heart Rate"
          value="120"
          unit="bpm"
          icon={<Heart size={20} fill="currentColor" />}
          variant="primary"
          subtitle="Normal"
        >
          {/* Small sparkline placeholder */}
          <div className="h-8 flex items-end gap-0.5 opacity-30">
            {[40, 70, 45, 90, 65, 80].map((h, i) => (
              <div key={i} className="flex-1 bg-primary rounded-full" style={{ height: `${h}%` }}></div>
            ))}
          </div>
        </DashboardCard>

        <DashboardCard
          title="Sleep"
          value="8"
          unit="h"
          icon={<Moon size={20} fill="currentColor" />}
          variant="secondary"
          subtitle="Deep Sleep"
        >
          <div className="h-8 flex items-end gap-0.5 opacity-30">
            {[60, 40, 80, 50, 70, 90].map((h, i) => (
              <div key={i} className="flex-1 bg-secondary rounded-full" style={{ height: `${h}%` }}></div>
            ))}
          </div>
        </DashboardCard>

        <DashboardCard
          title="Water Intake"
          value="2.5"
          unit="L"
          icon={<Droplets size={20} fill="currentColor" />}
          variant="accent"
          subtitle="Goal: 4L"
        >
          <div className="w-full bg-accent/20 h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-[#00ACC1] h-full rounded-full" style={{ width: '62.5%' }}></div>
          </div>
        </DashboardCard>

        <DashboardCard
          title="Calories"
          value="1,450"
          unit="kcal"
          icon={<Flame size={20} fill="currentColor" />}
          variant="success"
          subtitle="Active Burn"
        >
          <div className="h-8 flex items-end gap-0.5 opacity-30">
            {[30, 60, 40, 70, 55, 85].map((h, i) => (
              <div key={i} className="flex-1 bg-success rounded-full" style={{ height: `${h}%` }}></div>
            ))}
          </div>
        </DashboardCard>
      </section>

      {/* Weekly Activity Section */}
      <section className="bg-card p-6 rounded-4xl border border-white/5 space-y-6 shadow-xl">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="font-black text-lg tracking-tight">Weekly Activity</h2>
            <p className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">+12.5% from last week</p>
          </div>
          <div className="bg-background/50 p-1.5 rounded-xl border border-white/5 flex gap-1">
            <span className="px-3 py-1 bg-primary text-[10px] font-black text-white rounded-lg shadow-lg uppercase">Week</span>
            <span className="px-3 py-1 text-[10px] font-black text-foreground/30 uppercase cursor-pointer hover:text-foreground/50">Month</span>
          </div>
        </div>

        {/* Bar Chart Placeholder */}
        <div className="h-40 flex items-end justify-between gap-3 px-2">
          {[
            { day: 'Mon', h: 40 },
            { day: 'Tue', h: 70 },
            { day: 'Wed', h: 45 },
            { day: 'Thu', h: 90, active: true },
            { day: 'Fri', h: 65 },
            { day: 'Sat', h: 80 },
            { day: 'Sun', h: 55 },
          ].map((item, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-3 group">
              <div className="relative w-full flex items-end justify-center h-28">
                <div
                  className={`w-full rounded-full transition-all duration-500 group-hover:opacity-100 ${item.active ? 'bg-primary shadow-[0_0_15px_rgba(255,129,75,0.4)]' : 'bg-primary/20 opacity-60'}`}
                  style={{ height: `${item.h}%` }}
                ></div>
              </div>
              <span className={`text-[10px] font-bold transition-colors ${item.active ? 'text-primary' : 'text-foreground/30'}`}>{item.day}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
