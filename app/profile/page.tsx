export default function ProfilePage() {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold px-2">Profile</h1>
            <div className="bg-card p-6 rounded-[2.5rem] border border-border/50 flex flex-col items-center py-10 gap-4">
                <div className="w-24 h-24 bg-primary/20 rounded-full border-4 border-primary italic flex items-center justify-center text-2xl font-bold text-primary">
                    A
                </div>
                <h2 className="text-xl font-bold">Alex Johnson</h2>
                <p className="text-foreground/40">Elite Athlete</p>
            </div>
        </div>
    );
}
