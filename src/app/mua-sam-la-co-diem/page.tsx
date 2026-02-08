'use client';

import { useRouter } from 'next/navigation';

export default function MuaSamLaCoDiemPage() {
    const router = useRouter();

    return (
        <>
            <style jsx global>{`
:root {
    --retail-red-base: #ee272e;
    --retail-red-deep: #b51a21;
    }
body {
    font-family: "Manrope", sans-serif;
    background-color: var(--retail-red-base);
    }.premium-bg {
    background: radial-gradient(circle at 50% 50%, #f02d34 0%, #d11921 45%, #a30f15 100%);
    }.noise-texture {
    position: absolute;
    inset: 0;
    opacity: 0.12;
    mix-blend-mode: overlay;
    background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuCom4CG2cUHRB94DOBCjn9rnDRO3yN23hdKizInnYic6eUtAsbCRnbx6whDcI5IcXhChXwanV0woblojGvtSdC_eLWJ3itGtiR04zcDR03EfN1bGoqVQF2qSa5D0AXoNTT1T8LeBsNr5TL1AJ-L4szSk0KC_8FOZrydECuwX-__lRqmew7t6ftgY_QHzg3SPEqfS5U9KJ015pAGezWFvFRk8s313mNHZXl-KJ2jb9Iq6ERWE0vHqmqS3sv_G2crM28fyYUEOOVQcCk8);
    pointer-events: none;
    }.ambient-glow {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 140%;
    height: 100%;
    background: radial-gradient(circle at center, rgba(255, 60, 70, 0.35) 0%, transparent 60%);
    pointer-events: none;
    }
.glow-effect {
    box-shadow: 0 0 50px rgba(255, 255, 255, 0.4);
    }
.sparkle-dot {
    position: absolute;
    background: white;
    border-radius: 50%;
    filter: blur(0.3px);
    box-shadow: 0 0 6px rgba(255, 255, 255, 0.6);
    }
.shimmer-streak {
    position: absolute;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
    transform: rotate(-45deg);
    }
.sparkle-star {
    position: absolute;
    background: white;
    clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
    }

        body {
            min-height: max(884px, 100dvh);
            overflow: hidden;
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

            <div className="fixed top-0 left-0 w-full h-12 flex items-center justify-between px-8 z-50 pointer-events-none">
                <div className="text-white font-semibold text-sm">9:41</div>
                <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px]">signal_cellular_4_bar</span>
                    <span className="material-symbols-outlined text-[18px]">wifi</span>
                    <span className="material-symbols-outlined text-[20px]">battery_full</span>
                </div>
            </div>
            <div className="relative min-h-screen w-full flex flex-col items-center premium-bg overflow-hidden">
                <div className="noise-texture"></div>
                <div className="ambient-glow"></div>
                <div className="sparkle-dot w-0.5 h-0.5 top-[12%] left-[15%] opacity-40"></div>
                <div className="sparkle-dot w-1 h-1 top-[22%] right-[20%] opacity-60"></div>
                <div className="sparkle-dot w-0.5 h-0.5 top-[38%] left-[8%] opacity-30"></div>
                <div className="sparkle-dot w-1.5 h-1.5 top-[45%] right-[10%] opacity-50"></div>
                <div className="sparkle-dot w-0.5 h-0.5 bottom-[35%] left-[22%] opacity-40"></div>
                <div className="sparkle-dot w-1 h-1 bottom-[20%] right-[30%] opacity-60"></div>
                <div className="sparkle-dot w-0.5 h-0.5 top-[65%] left-[12%] opacity-30"></div>
                <div className="sparkle-dot w-1.5 h-1.5 top-[15%] right-[35%] opacity-20"></div>
                <div className="shimmer-streak w-[200%] h-32 top-[-10%] left-[-50%] opacity-20"></div>
                <div className="shimmer-streak w-[150%] h-24 top-[25%] left-[-20%] opacity-10"></div>
                <div className="shimmer-streak w-[180%] h-40 bottom-[5%] left-[-30%] opacity-15"></div>
                <div className="relative z-10 flex-1 w-full flex flex-col items-center justify-center px-8 pt-12">
                    <h1 className="text-3xl font-extrabold text-center mb-12 tracking-tight drop-shadow-lg">
                        Mua sắm là có điểm
                    </h1>
                    <div className="relative w-64 h-64 flex items-center justify-center mb-16">
                        <div className="absolute inset-0 bg-white/20 rounded-full blur-[60px]"></div>
                        <div className="sparkle-star w-4 h-4 top-2 right-6 opacity-90 shadow-[0_0_12px_white]"></div>
                        <div className="sparkle-star w-3 h-3 bottom-10 left-2 opacity-70 shadow-[0_0_10px_white]"></div>
                        <div className="sparkle-star w-5 h-5 top-1/2 -right-4 opacity-100 shadow-[0_0_15px_white]"></div>
                        <div className="relative w-48 h-48 rounded-full bg-white flex flex-col items-center justify-center shadow-[0_20px_60px_rgba(0,0,0,0.3)] glow-effect border-4 border-white/50">
                            <span className="text-primary text-5xl font-black mb-1 drop-shadow-sm">+2.500</span>
                            <span className="text-primary/60 text-sm font-bold uppercase tracking-widest">Điểm thưởng</span>
                            <div className="absolute -top-4 -right-2 w-12 h-12 bg-yellow-400 rounded-full border-4 border-white flex items-center justify-center shadow-lg">
                                <span className="material-symbols-outlined text-white text-xl font-bold">star</span>
                            </div>
                            <div className="absolute bottom-4 -left-6 w-10 h-10 bg-yellow-500 rounded-full border-4 border-white flex items-center justify-center shadow-lg">
                                <span className="material-symbols-outlined text-white text-lg font-bold">payments</span>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-3 gap-6 w-full max-w-sm mb-12">
                        <div className="flex flex-col items-center gap-3 cursor-pointer active:scale-95 transition-transform" onClick={() => router.push('/thong-tin-thanh-vien')}>
                            <div className="w-16 h-16 bg-white/95 rounded-2xl flex items-center justify-center shadow-xl backdrop-blur-sm">
                                <span className="material-symbols-outlined text-primary text-3xl">account_balance_wallet</span>
                            </div>
                            <span className="text-[12px] font-bold text-center leading-tight drop-shadow-md">Điểm thưởng</span>
                        </div>
                        <div className="flex flex-col items-center gap-3 cursor-pointer active:scale-95 transition-transform" onClick={() => router.push('/uu-dai')}>
                            <div className="w-16 h-16 bg-white/95 rounded-2xl flex items-center justify-center shadow-xl backdrop-blur-sm">
                                <span className="material-symbols-outlined text-primary text-3xl">confirmation_number</span>
                            </div>
                            <span className="text-[12px] font-bold text-center leading-tight drop-shadow-md">Voucher giảm giá</span>
                        </div>
                        <div className="flex flex-col items-center gap-3 cursor-pointer active:scale-95 transition-transform" onClick={() => router.push('/quyen-loi-loyalty')}>
                            <div className="w-16 h-16 bg-white/95 rounded-2xl flex items-center justify-center shadow-xl backdrop-blur-sm">
                                <span className="material-symbols-outlined text-primary text-3xl">verified_user</span>
                            </div>
                            <span className="text-[12px] font-bold text-center leading-tight drop-shadow-md">Ưu đãi bảo hành</span>
                        </div>
                    </div>
                </div>
                <div className="relative z-10 w-full px-8 pb-12 flex flex-col items-center">
                    <button className="w-full max-w-sm bg-white text-primary font-extrabold py-4 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.2)] active:scale-[0.98] transition-transform text-lg" onClick={() => router.push("/dang-nhap-nhanh")}>
                        Tiếp tục
                    </button>
                    <div className="flex gap-2 mt-8">
                        <div className="w-2 h-2 rounded-full bg-white/30"></div>
                        <div className="w-2 h-2 rounded-full bg-white/30"></div>
                        <div className="w-6 h-2 rounded-full bg-white shadow-[0_0_8px_white]"></div>
                    </div>
                </div>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-white/20 rounded-full"></div>
            </div>

        </>
    );
}
