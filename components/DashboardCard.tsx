import React from 'react';

interface DashboardCardProps {
    title: string;
    value: string;
    unit?: string;
    subtitle?: string;
    icon: React.ReactNode;
    variant?: 'default' | 'primary' | 'secondary' | 'accent' | 'success';
    className?: string;
    children?: React.ReactNode;
}

/**
 * Reusable Dashboard Card component for metric displays.
 * Supports different background variants matching the Figma design system.
 */
const DashboardCard: React.FC<DashboardCardProps> = ({
    title,
    value,
    unit,
    subtitle,
    icon,
    variant = 'default',
    className = '',
    children,
}) => {
    const getVariantStyles = () => {
        switch (variant) {
            case 'primary':
                return 'bg-[#FFE8E0] text-[#FF814B] border-transparent';
            case 'secondary':
                return 'bg-[#E8EAF6] text-[#6B7FD7] border-transparent';
            case 'accent':
                return 'bg-[#E0F7FA] text-[#00ACC1] border-transparent';
            case 'success':
                return 'bg-[#E8F5E9] text-[#2E7D32] border-transparent';
            default:
                return 'bg-card text-foreground border-white/5';
        }
    };

    const getIconContainerStyles = () => {
        switch (variant) {
            case 'primary': return 'bg-[#FF814B]/10 text-[#FF814B]';
            case 'secondary': return 'bg-[#6B7FD7]/10 text-[#6B7FD7]';
            case 'accent': return 'bg-[#BCEDF6] text-[#00ACC1]';
            case 'success': return 'bg-[#D0F8D2] text-[#2E7D32]';
            default: return 'bg-white/10 text-foreground';
        }
    };

    return (
        <div className={`p-5 rounded-4xl border animate-in zoom-in-95 duration-500 hover:shadow-premium transition-all cursor-pointer ${getVariantStyles()} ${className} flex flex-col gap-4 shadow-sm`}>
            <div className="flex justify-between items-start">
                <div className={`p-2.5 rounded-2xl flex items-center justify-center ${getIconContainerStyles()}`}>
                    {icon}
                </div>
                {children}
            </div>
            <div>
                <p className={`text-[10px] font-bold uppercase tracking-widest opacity-60`}>{title}</p>
                <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-2xl font-black tracking-tight">{value}</span>
                    {unit && <span className="text-xs font-bold opacity-40">{unit}</span>}
                </div>
                {subtitle && <p className="text-[10px] font-bold opacity-40 mt-0.5 uppercase tracking-tighter">{subtitle}</p>}
            </div>
        </div>
    );
};

export default DashboardCard;
