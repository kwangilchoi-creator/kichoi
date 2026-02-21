import ProfileCard from "./components/ProfileCard";
import CyberBackground from "./components/CyberBackground";
import HobbiesSection from "./components/HobbiesSection";

export default function Home() {
  const profileData = {
    name: "정보쌤 (IT Sam)",
    job: "초등학교 교사 (정보 업무 담당) / 개발자",
    age: "만 39세",
    contact: "010-8552-7385",
    email: "superiorz1@yu.ac.kr",
    image: "/profile.jpg",
    hobbies: ["돼지국밥", "하드코어 음악", "프로그래밍"]
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center py-20 px-4 overflow-hidden">
      {/* Background Effects */}
      <CyberBackground />

      <main className="w-full flex flex-col items-center gap-12 z-10">
        {/* Header Decorator */}
        <div className="text-center mb-4">
          <div className="inline-block px-3 py-1 bg-neon-cyan/20 border border-neon-cyan/50 text-neon-cyan text-[10px] font-mono uppercase tracking-[0.3em] animate-pulse">
            Protocol: Profile_v1.0.4-Stable
          </div>
        </div>

        {/* Profile Card */}
        <ProfileCard
          name={profileData.name}
          job={profileData.job}
          age={profileData.age}
          contact={profileData.contact}
          email={profileData.email}
          image={profileData.image}
        />

        {/* Hobbies Section */}
        <HobbiesSection hobbies={profileData.hobbies} />

        {/* Footer Decorator */}
        <footer className="mt-20 text-neon-cyan/30 text-[10px] font-mono uppercase tracking-widest text-center">
          <p>© 2026 IT_SAM_SYSTEMS. ALL RIGHTS RESERVED.</p>
          <p className="mt-2">Location: Digital_Frontier_Busan</p>
        </footer>
      </main>

      {/* Decorative Floating Particles */}
      <div className="fixed top-1/4 left-10 w-1 h-20 bg-gradient-to-b from-transparent via-neon-cyan to-transparent opacity-20 hidden md:block" />
      <div className="fixed bottom-1/4 right-10 w-1 h-20 bg-gradient-to-b from-transparent via-neon-pink to-transparent opacity-20 hidden md:block" />
    </div>
  );
}
