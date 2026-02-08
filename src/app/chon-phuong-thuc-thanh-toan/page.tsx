'use client';

import { useRouter } from 'next/navigation';

export default function ChonPhuongThucThanhToanPage() {
  const router = useRouter();

  return (
    <>
      <style jsx global>{`

        :root {
            --polarize-top: #A3080C;
            --polarize-bottom: #D71921;
            --glass-white: rgba(255, 255, 255, 0.15);
            --border-white: rgba(255, 255, 255, 0.3);
            --premium-gradient: linear-gradient(135deg, #6B21A8 0%, #F59E0B 100%);
        }
        @layer base {
            body {
                font-family: "Inter", sans-serif;
                -webkit-tap-highlight-color: transparent;
                background: linear-gradient(to bottom, var(--polarize-top) 0%, var(--polarize-bottom) 100%);
            }
        }
        @layer components {
            .glassmorphism {
                background: var(--glass-white);
                backdrop-filter: blur(25px);
                -webkit-backdrop-filter: blur(25px);
                border: 1px solid var(--border-white);
            }
            .deep-shadow {
                box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
            }
            .grain-overlay {
                position: fixed;
                inset: 0;
                background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
                opacity: 0.07;
                pointer-events: none;
                mix-blend-mode: overlay;
                z-index: 50;
            }
            .central-glow {
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-10%, -30%);
                width: 120%;
                height: 100%;
                background: radial-gradient(circle, rgba(255, 255, 255, 0.2) 0%, rgba(215, 25, 33, 0) 70%);
                filter: blur(80px);
                z-index: 0;
                pointer-events: none;
            }
            .bling-bling {
                position: absolute;
                background: white;
                border-radius: 50%;
                filter: blur(0.5px);
                opacity: 0.8;
                pointer-events: none;
                box-shadow: 0 0 8px 2px rgba(255, 255, 255, 0.6);
            }
            .text-brilliant {
                color: #FFFFFF;
                text-shadow: 0 0 15px rgba(255, 255, 255, 0.3);
            }
        }
    

        body {
            min-height: 100dvh;
            overflow-x: hidden;
        }
        .custom-scrollbar::-webkit-scrollbar {
            display: none;
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="grain-overlay"></div>
<div className="central-glow"></div>
<div className="relative min-h-screen flex flex-col max-w-md mx-auto">
<div className="bling-bling w-1 h-1 top-[15%] left-[10%]"></div>
<div className="bling-bling w-1.5 h-1.5 top-[35%] right-[5%]"></div>
<div className="bling-bling w-0.5 h-0.5 top-[60%] left-[8%]"></div>
<div className="bling-bling w-1 h-1 bottom-[25%] right-[12%]"></div>
<div className="bling-bling w-0.5 h-0.5 bottom-[40%] left-[20%]"></div>
<header className="relative z-10 px-6 pt-14 pb-4 flex items-center justify-between">
<button className="w-10 h-10 flex items-center justify-center rounded-full glassmorphism" onClick={() => router.back()}>
<span className="material-symbols-outlined text-white text-xl">arrow_back_ios_new</span>
</button>
<h1 className="text-lg font-extrabold tracking-tight text-brilliant uppercase italic">Thanh toán</h1>
<div className="w-10"></div>
</header>
<main className="relative z-10 flex-1 px-6 overflow-y-auto custom-scrollbar pb-44">
<div className="text-center py-10">
<p className="text-white/90 text-[10px] font-black uppercase tracking-[0.3em] mb-3">Số tiền cần thanh toán</p>
<div className="relative inline-block">
<h2 className="text-5xl font-black text-brilliant tracking-tighter drop-shadow-2xl">
                        31.490.000đ
                    </h2>
<span className="material-symbols-outlined absolute -top-5 -right-8 text-white text-2xl opacity-100 drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">auto_awesome</span>
</div>
</div>
<div className="relative mb-10">
<div className="glassmorphism p-5 rounded-[2.5rem] flex items-center justify-between deep-shadow relative overflow-hidden">
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-xl">
<span className="material-symbols-outlined text-yellow-400 font-bold fill-1">stars</span>
</div>
<div>
<p className="text-[10px] text-white/90 font-black uppercase tracking-widest">Ưu đãi Loyalty</p>
<p className="text-brilliant font-black text-xl">+2.500 điểm</p>
</div>
</div>
<div className="bg-[var(--premium-gradient)] px-4 py-2 rounded-2xl shadow-lg border border-white/20">
<span className="text-[10px] text-white font-black tracking-widest">PREMIUM</span>
</div>
</div>
</div>
<div className="space-y-4 relative">
<p className="text-[11px] font-black text-white/90 uppercase tracking-[0.25em] px-2">Phương thức thanh toán</p>
<label className="relative block group">
<input defaultChecked className="hidden peer" name="payment" type="radio" />
<div className="glassmorphism p-4 rounded-[2.2rem] flex items-center justify-between peer-checked:bg-white/30 peer-checked:border-white/60 transition-all duration-300 deep-shadow">
<div className="flex items-center gap-4">
<div className="w-14 h-14 rounded-2xl bg-[#D82D8B] flex items-center justify-center p-2.5 shadow-[0_8px_20px_rgba(216,45,139,0.4)] border border-white/20">
<img alt="MoMo Logo" className="w-full h-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUb4uxRuh-EZJwVKl9hut22kncr8EkWeWm2CnfBoBy_OHefqF3zQze1yXtSU0SopvnP-4FTTlca09L_epDCJg-qic05m7eficvghJW-l5UD3cysKYH1nOzLOcRSyCQwzetlEnQLcfuM7bu2OBf6cVoClF3Wb05i5VhiyCQK4ykK1PFym9Mby2fE3r5DXvtcSl6yMojZnrwXk8NSUzpJurhFhCM6RDnq7QLxPGPoh0Fb_7PbEVLPhIqbPz7rVhtEfTbTR2vuCUaPlds" />
</div>
<div>
<h3 className="font-bold text-brilliant text-base">Ví MoMo</h3>
<p className="text-[11px] text-white/80 font-medium">Xác thực tức thì</p>
</div>
</div>
<div className="w-6 h-6 rounded-full border-2 border-white/50 peer-checked:border-white peer-checked:bg-white flex items-center justify-center transition-all">
<span className="material-symbols-outlined text-[#D71921] text-lg font-black opacity-0 peer-checked:opacity-100">check</span>
</div>
</div>
<div className="bling-bling w-1 h-1 -top-1 -left-1 opacity-0 group-hover:opacity-100 transition-opacity"></div>
</label>
<label className="relative block group">
<input className="hidden peer" name="payment" type="radio" />
<div className="glassmorphism p-4 rounded-[2.2rem] flex items-center justify-between peer-checked:bg-white/30 peer-checked:border-white/60 transition-all duration-300 deep-shadow">
<div className="flex items-center gap-4">
<div className="w-14 h-14 rounded-2xl bg-[#008FE5] flex items-center justify-center p-2 shadow-[0_8px_20px_rgba(0,143,229,0.4)] border border-white/20">
<img alt="ZaloPay Logo" className="w-full h-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOBRMGDg3700w-ZoFNuEcfHR990TAT9GF0RoTId2IL-_sPfwAqGLsG6M9jW_1SrZcVx3QH2c6xKU7hHrhp4ai5xevrl8oX5pidKOyqnHbtDuacyVvufckMNIqN9IfiBEuVJgi992hFMfAzFwHuUmwEReEx_iq_IRhgLmIlcmoxpZG40yTJXq3HW02YTxSCSFULq92Akpe2_lGvLWXdJTnYYBSlIQNI2-cr8K31t4BWB70MBniVtTO5M-z6MzSS76Z8ZPaSZKqPX66x" />
</div>
<div>
<h3 className="font-bold text-brilliant text-base">ZaloPay</h3>
<p className="text-[11px] text-white/80 font-medium">Giảm ngay 200.000đ</p>
</div>
</div>
<div className="w-6 h-6 rounded-full border-2 border-white/50 peer-checked:border-white peer-checked:bg-white flex items-center justify-center transition-all">
<span className="material-symbols-outlined text-[#D71921] text-lg font-black opacity-0 peer-checked:opacity-100">check</span>
</div>
</div>
</label>
<label className="relative block group">
<input className="hidden peer" name="payment" type="radio" />
<div className="glassmorphism p-4 rounded-[2.2rem] flex items-center justify-between peer-checked:bg-white/30 peer-checked:border-white/60 transition-all duration-300 deep-shadow">
<div className="flex items-center gap-4">
<div className="w-14 h-14 rounded-2xl bg-black flex items-center justify-center p-2 shadow-[0_8px_20px_rgba(0,0,0,0.4)] border border-white/20">
<img alt="Apple Pay" className="w-full h-full object-contain invert" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7Z1bKge2pjFD3w9Ihq2mAvNjWZ5Yfxs4stowrJdRU0Wi9Afkr_qpa_jQbCJMBtztPlLVTyDVIcck9pQgC2t58L8R-aoY_TiLzmjwI8cPM9wLYu29zwmtrMlcFTzFAE3I0o33SCto-DZ8ZmO2RQkuCl2ClYkfcuEIchVySxQ9SmD-GJM8b0UitsUDsLBqHhkmLe3HFruGyLrJInOasz-VLnJkHIfpBCmcNbWOyzRuD7HeGS1lHvPVfKjQVTaYJ-1hLrwkusG9okZqD" />
</div>
<div>
<h3 className="font-bold text-brilliant text-base">Apple Pay</h3>
<p className="text-[11px] text-white/80 font-medium">Bảo mật một chạm</p>
</div>
</div>
<div className="w-6 h-6 rounded-full border-2 border-white/50 peer-checked:border-white peer-checked:bg-white flex items-center justify-center transition-all">
<span className="material-symbols-outlined text-[#D71921] text-lg font-black opacity-0 peer-checked:opacity-100">check</span>
</div>
</div>
</label>
<label className="relative block group">
<input className="hidden peer" name="payment" type="radio" />
<div className="glassmorphism p-4 rounded-[2.2rem] flex items-center justify-between peer-checked:bg-white/30 peer-checked:border-white/60 transition-all duration-300 deep-shadow">
<div className="flex items-center gap-4">
<div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center shadow-xl border border-white/30 backdrop-blur-sm">
<span className="material-symbols-outlined text-white text-3xl">credit_card</span>
</div>
<div>
<h3 className="font-bold text-brilliant text-base">Thẻ Quốc tế</h3>
<p className="text-[11px] text-white/80 font-medium">Visa, Mastercard, JCB</p>
</div>
</div>
<div className="w-6 h-6 rounded-full border-2 border-white/50 peer-checked:border-white peer-checked:bg-white flex items-center justify-center transition-all">
<span className="material-symbols-outlined text-[#D71921] text-lg font-black opacity-0 peer-checked:opacity-100">check</span>
</div>
</div>
</label>
</div>
</main>
<div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-6 z-40">
<div className="absolute inset-0 bg-gradient-to-t from-[var(--polarize-bottom)] via-[var(--polarize-bottom)]/95 to-transparent -z-10 h-56 -top-16"></div>
<button className="w-full bg-white text-[#D71921] h-16 rounded-[2rem] font-black text-lg shadow-[0_20px_40px_rgba(0,0,0,0.4)] active:scale-[0.97] transition-all flex items-center justify-center gap-3" onClick={() => router.push('/thanh-toan-thanh-cong')}>
                THANH TOÁN NGAY
                <span className="material-symbols-outlined font-black">chevron_right</span>
</button>
<div className="mt-5 flex justify-center gap-2 items-center">
<span className="material-symbols-outlined text-[14px] text-white/80">verified_user</span>
<p className="text-[10px] text-white/80 uppercase tracking-[0.25em] font-black">An toàn & Bảo mật</p>
</div>
</div>
</div>

    </>
  );
}
