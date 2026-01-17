export default function AddPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold px-2">Quick Log</h1>
            <div className="grid grid-cols-2 gap-4">
                {['Workout', 'Meal', 'Water', 'Sleep'].map((item) => (
                    <button key={item} className="bg-card p-4 rounded-3xl border border-border/50 hover:border-primary/50 transition-colors aspect-square flex flex-col items-center justify-center gap-2">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                            +
                        </div>
                        <span className="font-medium">{item}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
