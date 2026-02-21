'use client';

interface HobbiesSectionProps {
    hobbies: string[];
}

export default function HobbiesSection({ hobbies }: HobbiesSectionProps) {
    return (
        <div className="w-full max-w-2xl mt-12 px-4">
            <h2 className="text-2xl font-bold text-neon-pink mb-6 uppercase tracking-widest flex items-center gap-3">
                <span className="w-10 h-[2px] bg-neon-pink shadow-[0_0_5px_var(--neon-pink)]" />
                Favorite Things
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {hobbies.map((hobby, index) => (
                    <div
                        key={index}
                        className="group relative cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-neon-cyan/10 border border-neon-cyan/20 group-hover:bg-neon-cyan/20 group-hover:border-neon-cyan/50 transition-all duration-300 transform group-hover:-translate-y-1" />
                        <div className="relative p-4 text-center font-mono text-white tracking-tighter uppercase text-sm md:text-base">
                            <span className="text-neon-cyan mr-2">&gt;</span>
                            {hobby}
                        </div>
                        {/* Corner Decorative Dots */}
                        <div className="absolute top-1 left-1 w-1 h-1 bg-neon-cyan" />
                        <div className="absolute bottom-1 right-1 w-1 h-1 bg-neon-pink animate-pulse" />
                    </div>
                ))}
            </div>
        </div>
    );
}
