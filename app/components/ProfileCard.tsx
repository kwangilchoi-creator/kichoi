'use client';

import Image from 'next/image';

interface ProfileCardProps {
    name: string;
    job: string;
    age: string;
    contact: string;
    email: string;
    image: string;
}

export default function ProfileCard({ name, job, age, contact, email, image }: ProfileCardProps) {
    return (
        <div className="relative group">
            {/* Outer Glow Decoration */}
            <div className="absolute -inset-1 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200" />

            {/* Main Card Content */}
            <div className="relative flex flex-col items-center bg-black/80 backdrop-blur-xl border border-neon-cyan/30 rounded-lg p-8 md:p-12 w-full max-w-2xl overflow-hidden shadow-[0_0_20px_rgba(0,243,255,0.1)]">

                {/* Decorative Corner Borders */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-neon-cyan shadow-[0_0_5px_var(--neon-cyan)]" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-neon-pink shadow-[0_0_5px_var(--neon-pink)]" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-neon-purple shadow-[0_0_5px_var(--neon-purple)]" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-neon-cyan shadow-[0_0_5px_var(--neon-cyan)]" />

                {/* Profile Image Section */}
                <div className="relative mb-8">
                    <div className="w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden border-2 border-neon-cyan shadow-[0_0_15px_var(--neon-cyan)]">
                        <Image
                            src={image}
                            alt={name}
                            width={300}
                            height={300}
                            className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-500 transform hover:scale-110"
                        />
                    </div>
                    {/* Animated Ring */}
                    <div className="absolute -inset-2 rounded-full border border-dashed border-neon-pink/30 animate-[spin_10s_linear_infinite]" />
                </div>

                {/* Text Contents */}
                <div className="text-center z-10">
                    <h1 className="text-4xl md:text-6xl font-bold mb-2 animate-glitch tracking-tighter">
                        <span className="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">{name}</span>
                    </h1>
                    <p className="text-neon-cyan text-lg md:text-xl font-mono mb-6 uppercase tracking-[0.2em]">
                        {job}
                    </p>

                    <div className="flex flex-col gap-4 text-sm md:text-base font-mono text-gray-300">
                        <div className="flex items-center justify-center gap-2 group/item">
                            <span className="text-neon-pink">[AGE]</span>
                            <span className="group-hover:text-white transition-colors">{age}</span>
                        </div>
                        <div className="flex items-center justify-center gap-2 group/item">
                            <span className="text-neon-cyan">[PHONE]</span>
                            <span className="group-hover:text-white transition-colors">{contact}</span>
                        </div>
                        <div className="flex items-center justify-center gap-2 group/item">
                            <span className="text-neon-purple">[EMAIL]</span>
                            <span className="group-hover:text-white transition-colors text-xs md:text-base">{email}</span>
                        </div>
                    </div>
                </div>

                {/* Fake Tech Data */}
                <div className="mt-8 pt-6 border-t border-neon-cyan/20 w-full flex justify-between text-[10px] font-mono text-neon-cyan/50 uppercase italic">
                    <span>Secure Connection Established</span>
                    <span className="animate-pulse">System Online</span>
                </div>
            </div>
        </div>
    );
}
