'use client';

import { useRouter } from 'next/navigation';

export default function VisionBoardPage() {
  const router = useRouter();

  return (
    <>
      <style jsx global>{`

        @layer utilities {
            .bg-polarize-red {
                background: radial-gradient(circle at center, #D71921 0%, #A3080C 100%);
            }
            .gold-dust {
                background-image: url("https://www.transparenttextures.com/patterns/stardust.png");
                opacity: 0.4;
            }
            .grain-overlay {
                background-image: url("https://www.transparenttextures.com/patterns/noise-lines.png");
                opacity: 0.05;
                pointer-events: none;
            }
            .glass-morphism {
                background: rgba(255, 255, 255, 0.15);
                backdrop-filter: blur(20px);
                border: 1px solid rgba(255, 255, 255, 0.2);
            }
            .poster-shadow {
                box-shadow: 0 40px 80px -15px rgba(0,0,0,0.6), 0 20px 40px -20px rgba(0,0,0,0.4);
            }
            .text-glow {
                text-shadow: 0 0 20px rgba(255,255,255,0.4);
            }
            .collage-img {
                @apply absolute transition-transform duration-500 hover:scale-105;
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            }
            .red-tape-overlay {
                background: rgba(163, 8, 12, 0.7);
                mix-blend-mode: multiply;
            }
        }
    

        body {
            min-height: max(844px, 100dvh);
            background-color: #A3080C;
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="relative h-full w-full flex flex-col items-center bg-polarize-red overflow-hidden">
<div className="absolute inset-0 gold-dust pointer-events-none"></div>
<div className="absolute inset-0 grain-overlay pointer-events-none"></div>
<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(215,25,33,0.3)_0%,_transparent_70%)] pointer-events-none"></div>
<div className="w-full z-[100] flex items-center justify-between p-6">
<button className="flex items-center justify-center size-10 rounded-full glass-morphism active:scale-90 transition-transform" onClick={() => router.back()}>
<span className="material-symbols-outlined text-xl font-light">arrow_back_ios_new</span>
</button>
<div className="flex flex-col items-center">
<span className="text-[10px] font-bold tracking-[0.4em] uppercase text-white/60">Elite Member</span>
<span className="text-[12px] font-serif italic text-white/90">Vision Board Edition</span>
</div>
<button className="flex items-center justify-center size-10 rounded-full glass-morphism active:scale-90 transition-transform" onClick={() => console.log('Clicked: more_horiz')}>
<span className="material-symbols-outlined text-xl font-light">more_horiz</span>
</button>
</div>
<div className="relative w-[92%] h-[68%] max-w-md mt-2">
<div className="w-full h-full bg-black rounded-lg poster-shadow overflow-hidden relative border-4 border-white/10">
<div className="absolute inset-0 z-0">
<img alt="Luxury Car Backdrop" className="collage-img top-0 left-0 w-full h-full object-cover brightness-50" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQzmwNw48H-KYSNCBU5elTvbAqofprRSSFhsIOnTPrbs6WrDQJ2tQSymtaGYQt60xtQ5P1taic2jxgzOZAfAGusIGpZGnCMVH6ZhW8QRDmGWvrTJ8T5nrK_IqJsCXj6P-l-PLoYG7bGXJ9yQ1855iZY_vce55e6Lh9cW4Fn6ZDkO_Vdah3UxYPEnZXUpIaSF85_BFQqsHGDZ0ydGMsOL1SGeyTO8s-9SWnwVqjh3BYlKeubWLD8zYvhIPllS19OG4zI0I023GKEQyi" />
<div className="collage-img -top-4 -left-10 w-64 h-64 rotate-[-15deg] opacity-80">
<img alt="Cafe Lifestyle" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaYbYgKNapxm3gV0YAv7WfsNwW3IK_JuAvOJ-dLYCeo6cGf65fRC2oR80CFWgsn5FJmHybtFJLKem6TWl9i5ZcNZSw5biTEwCpmEmMcAT4FwwV7AD7_hGzGyE_uKuTHU-aJnSBKj-RSJn72jafSgTwN0ucOgaBPkaRMJUAVZtKMRNBtgNKiQ-9NVbYkeGpYGOTnTUV0Hlz2CaGppoibRT582Bb4zwFXHVAbRtz5wD15kuDcw3xqddfA4oS6x0ZYM_nqSo2y5V6278a" />
</div>
<div className="collage-img top-1/4 -right-20 w-80 h-60 rotate-[10deg] z-10">
<img alt="Luxury Tech" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVSYVDxXMLuzrJd6mXE98c5H6UfDndJDLybhg5Rqe9PWkhogisygtt-YEM8QyLIhy_DKVU4cKapBF_6QicpexujmPKeUKforXvlYmlFCZMqIx1Ys5JuGYiZSXgWBSMvXgSC6ccdZ3j8GU-6P1nYYbk4pzXA9efLRS9hV0zyqeOKvH1scUK-4HGJg8HyEwu2qRfrrcGdE2sdHGVSMXe3DpqWypAALcdpvHzOw5MJ_SXJHxabngJd_15VpCKjEMOIl3T13vGTGxGsk6j" />
</div>
<div className="collage-img -bottom-10 -left-10 w-72 h-80 rotate-[5deg] z-10">
<img alt="Lifestyle Detail" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaYbYgKNapxm3gV0YAv7WfsNwW3IK_JuAvOJ-dLYCeo6cGf65fRC2oR80CFWgsn5FJmHybtFJLKem6TWl9i5ZcNZSw5biTEwCpmEmMcAT4FwwV7AD7_hGzGyE_uKuTHU-aJnSBKj-RSJn72jafSgTwN0ucOgaBPkaRMJUAVZtKMRNBtgNKiQ-9NVbYkeGpYGOTnTUV0Hlz2CaGppoibRT582Bb4zwFXHVAbRtz5wD15kuDcw3xqddfA4oS6x0ZYM_nqSo2y5V6278a" />
</div>
<div className="collage-img -bottom-20 -right-10 w-80 h-80 rotate-[-8deg] z-10 brightness-75">
<img alt="Automobile Luxury" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQzmwNw48H-KYSNCBU5elTvbAqofprRSSFhsIOnTPrbs6WrDQJ2tQSymtaGYQt60xtQ5P1taic2jxgzOZAfAGusIGpZGnCMVH6ZhW8QRDmGWvrTJ8T5nrK_IqJsCXj6P-l-PLoYG7bGXJ9yQ1855iZY_vce55e6Lh9cW4Fn6ZDkO_Vdah3UxYPEnZXUpIaSF85_BFQqsHGDZ0ydGMsOL1SGeyTO8s-9SWnwVqjh3BYlKeubWLD8zYvhIPllS19OG4zI0I023GKEQyi" />
</div>
</div>
<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 z-40">
<img alt="iPhone 15 Pro Max Silver" className="w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.8)] scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtFhLBrUmssVz8VlSAzsrLZeFzNQwqJPDEuGKdHiYyVz91VvjeAB9lBerN5Mzfht__ot69KfFJOHWKv_PA9DC5zHyH7vmHaZu2x5u64fmJogbNhm-x7pMX4ksUtV0WFc9PXkxLFz_56DhX67V3B_iQ1ClMK4JEE8zErDZhtRtXVAtFe9o0TfbAN93xxGUqNyI21v944-OJVhw67Vzy6h_dKUbQUwmWDCEqKWldF8Rc63zAVdo_G82wOeh95HS3fZls_qGT5rUsTm2c" />
</div>
<div className="absolute inset-0 z-50 pointer-events-none p-6 flex flex-col justify-between">
<div className="flex justify-between items-start">
<div className="bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 rounded-sm">
<span className="text-[9px] font-bold tracking-[0.3em] text-white">EST. 2026</span>
</div>
<div className="bg-black text-white px-4 py-2 rounded-none border-l-4 border-luxury-gold shadow-2xl">
<span className="block text-[8px] tracking-[0.3em] font-bold text-white/60">PERSONA</span>
<span className="text-[12px] font-black tracking-widest text-luxury-gold uppercase">ELITE USER</span>
</div>
</div>
<div className="relative">
<div className="absolute -top-32 left-0 w-full">
<h2 className="font-serif text-[180px] font-black italic text-white/[0.08] leading-none tracking-tighter select-none">2026</h2>
</div>
<div className="flex justify-between items-end">
<div className="rotate-[-90deg] origin-bottom-left -mb-6">
<span className="text-[10px] font-bold tracking-[0.5em] text-white/40 uppercase">Manifesting Greatness</span>
</div>
<div className="text-right">
<p className="font-serif text-7xl font-black italic text-white tracking-tighter drop-shadow-lg">2026</p>
<p className="font-handwriting text-3xl text-luxury-gold drop-shadow-md">The Golden Era</p>
</div>
</div>
</div>
</div>
<div className="absolute inset-0 z-[45] pointer-events-none opacity-20 bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]"></div>
<div className="absolute inset-0 z-[46] pointer-events-none mix-blend-overlay bg-gradient-to-b from-transparent via-black/20 to-black/60"></div>
</div>
</div>
<p className="mt-6 text-[14px] font-serif italic text-white/80 tracking-wide text-glow text-center px-10">
        "Nơi phong cách thượng lưu hội tụ cùng công nghệ tương lai."
    </p>
<div className="absolute bottom-10 w-[90%] max-w-sm z-[100]">
<div className="glass-morphism rounded-full p-2 flex items-center justify-between gap-3 shadow-2xl border-white/10">
<button className="flex-1 bg-white text-ddv-red py-4 rounded-full font-bold tracking-widest text-[13px] shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2 group" onClick={() => console.log('Clicked: LƯU ẢNH download')}>
                LƯU ẢNH
                <span className="material-symbols-outlined text-[18px] group-hover:translate-y-0.5 transition-transform">download</span>
</button>
<button className="flex items-center justify-center size-14 bg-fb-blue/20 backdrop-blur-md rounded-full border border-white/10 active:scale-90 transition-transform group" onClick={() => console.log('Clicked: ')}>
<svg className="size-6 fill-white group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path>
</svg>
</button>
</div>
<div className="flex flex-col items-center gap-1 mt-6">
<p className="text-[10px] font-light text-white/50 tracking-[0.3em] uppercase">
                #VisionBoard2026 #LuxuryTech #EliteLoyalty
            </p>
<div className="h-[2px] w-8 bg-white/20 rounded-full mt-2"></div>
</div>
</div>
</div>

    </>
  );
}
