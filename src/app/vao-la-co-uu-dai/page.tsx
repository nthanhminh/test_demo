'use client';

import { useRouter } from 'next/navigation';

export default function VaoLaCoUuDaiPage() {
    const router = useRouter();

    return (
        <>
            <style jsx global>{`
:root {
    --bg-top: #A3080C;
    --bg-bottom: #D71921;
    }
body {
    font-family: "Manrope", sans-serif;
    background: var(--bg-top);
    }
.bg-velvet-gradient {
    background: linear-gradient(to bottom, var(--bg-top) 0%, var(--bg-bottom) 100%);
    }
.grain-texture {
    background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuAcBcAK4walMEDYnHZeJtbMG2xjaPQmg2m50Z8mCcsNkHuRJO24eS7KRSYJpW1_WnK7RzB4HeQbsSE2EwJB6rRqxLej6msbls65F_rbugJRx6uSSWhS7G-ygfOpN4cwj5gA67XNWgWpGRqOKBlwRvqn4uq2uRa1L2L8_CmgirPRlTfNcONcL3TEBlBDKDTkpoz-5zYkNv4XKlQt2pzy50eawQj0JT5LuE0zRhHELaFr2CQVxEY7A6ZszHhruwKtoF5X8yoX0Ji8ewMr);
    opacity: 0.12;
    mix-blend-mode: overlay;
    }
.ambient-glow {
    background: radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0) 70%);
    }
.card-glow {
    box-shadow: 0 10px 40px -10px rgba(0, 0, 0, 0.4), 0 0 25px rgba(255, 255, 255, 0.08);
    }
.bling-dot {
    @apply absolute rounded-full bg-white;
    box-shadow: 0 0 10px 2px rgba(255, 255, 255, 0.4);
    }

        body {
            min-height: max(884px, 100dvh);
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

            <div className="fixed inset-0 bg-velvet-gradient z-0"></div>
            <div className="fixed inset-0 grain-texture z-0 pointer-events-none"></div>
            <div className="fixed inset-0 ambient-glow z-0 pointer-events-none"></div>
            <div className="fixed top-0 left-0 w-full h-12 flex items-center justify-between px-8 z-50">
                <div className="text-white font-semibold text-sm">9:41</div>
                <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px]">signal_cellular_4_bar</span>
                    <span className="material-symbols-outlined text-[18px]">wifi</span>
                    <span className="material-symbols-outlined text-[20px]">battery_full</span>
                </div>
            </div>
            <div className="relative flex h-screen w-full flex-col z-10">
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <div className="bling-dot w-1 h-1 top-[18%] left-[12%] opacity-40"></div>
                    <div className="bling-dot w-1.5 h-1.5 top-[28%] right-[15%] opacity-50"></div>
                    <div className="bling-dot w-1 h-1 top-[45%] left-[8%] opacity-30"></div>
                    <div className="bling-dot w-2 h-2 top-[70%] right-[12%] opacity-40"></div>
                    <div className="bling-dot w-1 h-1 bottom-[35%] left-[20%] opacity-25"></div>
                    <div className="bling-dot w-1.5 h-1.5 bottom-[20%] right-[25%] opacity-45"></div>
                    <span className="material-symbols-outlined absolute top-36 right-10 text-white/10 text-4xl">auto_awesome</span>
                    <span className="material-symbols-outlined absolute bottom-1/4 left-6 text-white/5 text-6xl">flare</span>
                </div>
                <div className="relative grow flex flex-col items-center justify-center px-6 pt-24">
                    <div className="relative w-full max-w-[320px] aspect-square flex items-center justify-center">
                        <div className="absolute w-52 h-36 bg-white/10 rounded-3xl border border-white/20 backdrop-blur-sm card-glow rotate-[-18deg] -translate-x-12 translate-y-8 z-0"></div>
                        <div className="absolute w-64 h-40 bg-white/25 rounded-3xl border border-white/30 backdrop-blur-md card-glow rotate-[12deg] translate-x-10 -translate-y-4 z-10 flex items-center justify-center">
                            <span className="material-symbols-outlined text-white/40 text-6xl">card_giftcard</span>
                        </div>
                        <div className="relative w-72 h-44 bg-white rounded-3xl card-glow rotate-[-4deg] z-20 flex flex-col p-6 text-[#A3080C] overflow-hidden">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-[#A3080C]/5 rounded-full -mr-8 -mt-8"></div>
                            <div className="flex justify-between items-start relative z-10">
                                <div className="w-12 h-12 bg-[#A3080C]/10 rounded-2xl flex items-center justify-center">
                                    <span className="material-symbols-outlined text-3xl font-bold">confirmation_number</span>
                                </div>
                                <div className="bg-[#A3080C] text-white text-[11px] font-black px-3 py-1.5 rounded-full shadow-lg shadow-[#A3080C]/20">ƯU ĐÃI KHỦNG</div>
                            </div>
                            <div className="mt-auto relative z-10">
                                <p className="text-[11px] uppercase tracking-[0.15em] font-extrabold text-[#A3080C]/60">Voucher Độc Quyền</p>
                                <div className="flex items-baseline gap-1">
                                    <p className="text-4xl font-black tracking-tight">-1.000.000</p>
                                    <p className="text-xl font-extrabold">đ</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="text-center mt-12 z-30">
                        <h1 className="text-4xl font-extrabold tracking-tight mb-4 drop-shadow-xl">Vào là có ưu đãi</h1>
                        <p className="text-xl font-medium text-white/80">Giảm thêm – Tích điểm – Quà tặng</p>
                    </div>
                </div>
                <div className="px-8 pb-16 pt-6 z-30">
                    <button className="w-full bg-white text-[#A3080C] text-xl font-extrabold py-5 rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.25)] active:scale-[0.97] transition-all flex items-center justify-center gap-2" onClick={() => router.push('/mua-sam-la-co-diem')}>
                        Nhận ưu đãi ngay
                        <span className="material-symbols-outlined font-black">arrow_forward</span>
                    </button>
                    <div className="flex justify-center gap-3 mt-10">
                        <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                        <div className="w-10 h-2.5 rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.4)]"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                    </div>
                </div>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-36 h-1.5 bg-white/20 rounded-full"></div>
            </div>

        </>
    );
}
