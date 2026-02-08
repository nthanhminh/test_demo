'use client';

import { useRouter } from 'next/navigation';

export default function ChonPhongCachPage() {
  const router = useRouter();

  return (
    <>
      <style jsx global>{`

        @layer utilities {
            .paper-texture {
                background-image: url("https://www.transparenttextures.com/patterns/handmade-paper.png");
            }
            .film-grain::after {
                content: "";
                position: absolute;
                inset: 0;
                background-image: url("https://www.transparenttextures.com/patterns/stardust.png");
                opacity: 0.15;
                pointer-events: none;
            }
            .red-glow-aura {
                background: radial-gradient(circle at 50% 50%, rgba(227, 24, 55, 0.08) 0%, rgba(227, 24, 55, 0) 70%);
            }
            .theme-card-selected {
                box-shadow: 0 0 25px rgba(227, 24, 55, 0.5), inset 0 0 10px rgba(227, 24, 55, 0.2);
                border-color: #E31837;
            }
            .sparkle-dot {
                position: absolute;
                width: 3px;
                height: 3px;
                background-color: white;
                border-radius: 50%;
                box-shadow: 0 0 6px 1px white;
            }
            .collage-preview {
                aspect-ratio: 1/1;
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 4px;
                padding: 8px;
            }
        }
    

        body {
            min-height: 100dvh;
            background-color: #f5f2ed;
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="relative h-screen w-full flex flex-col paper-texture film-grain bg-[#fcf9f5]">
<div className="absolute inset-0 pointer-events-none z-0">
<div className="absolute top-1/4 -left-20 w-[300px] h-[300px] bg-brand-red/5 rounded-full blur-[80px]"></div>
<div className="absolute bottom-1/4 -right-20 w-[350px] h-[350px] bg-brand-red/10 rounded-full blur-[100px]"></div>
<div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black/[0.02] to-transparent"></div>
<div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-white/60 to-transparent"></div>
</div>
<div className="relative z-50 flex items-center justify-between p-6">
<button className="flex items-center justify-center size-10 rounded-full border border-black/10 bg-white/40 backdrop-blur-md active:scale-90 transition-transform" onClick={() => router.back()}>
<span className="material-symbols-outlined text-xl font-light">arrow_back_ios_new</span>
</button>
<div className="flex flex-col items-center">
<span className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-60">DI ĐỘNG VIỆT</span>
<span className="text-[12px] font-serif italic">Vision Board 2026</span>
</div>
<div className="size-10"></div>
</div>
<div className="flex-1 px-6 overflow-y-auto pb-36 relative z-10">
<h1 className="font-serif text-[26px] text-center tracking-widest uppercase mb-10 mt-6 leading-relaxed">
            CHỌN PHONG CÁCH <br /> CỦA BẠN
        </h1>
<div className="grid grid-cols-2 gap-5">
<div className="flex flex-col gap-3 group">
<div className="relative aspect-square rounded-[24px] bg-white border-[2.5px] theme-card-selected overflow-hidden transition-all duration-300">
<div className="collage-preview w-full h-full opacity-100">
<img alt="Minimal 1" className="w-full h-full object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVSYVDxXMLuzrJd6mXE98c5H6UfDndJDLybhg5Rqe9PWkhogisygtt-YEM8QyLIhy_DKVU4cKapBF_6QicpexujmPKeUKforXvlYmlFCZMqIx1Ys5JuGYiZSXgWBSMvXgSC6ccdZ3j8GU-6P1nYYbk4pzXA9efLRS9hV0zyqeOKvH1scUK-4HGJg8HyEwu2qRfrrcGdE2sdHGVSMXe3DpqWypAALcdpvHzOw5MJ_SXJHxabngJd_15VpCKjEMOIl3T13vGTGxGsk6j" />
<img alt="Minimal 2" className="w-full h-full object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtFhLBrUmssVz8VlSAzsrLZeFzNQwqJPDEuGKdHiYyVz91VvjeAB9lBerN5Mzfht__ot69KfFJOHWKv_PA9DC5zHyH7vmHaZu2x5u64fmJogbNhm-x7pMX4ksUtV0WFc9PXkxLFz_56DhX67V3B_iQ1ClMK4JEE8zErDZhtRtXVAtFe9o0TfbAN93xxGUqNyI21v944-OJVhw67Vzy6h_dKUbQUwmWDCEqKWldF8Rc63zAVdo_G82wOeh95HS3fZls_qGT5rUsTm2c" />
<div className="col-span-2 w-full h-full bg-[#f0f0f0] rounded-lg overflow-hidden">
<img alt="Minimal 3" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaYbYgKNapxm3gV0YAv7WfsNwW3IK_JuAvOJ-dLYCeo6cGf65fRC2oR80CFWgsn5FJmHybtFJLKem6TWl9i5ZcNZSw5biTEwCpmEmMcAT4FwwV7AD7_hGzGyE_uKuTHU-aJnSBKj-RSJn72jafSgTwN0ucOgaBPkaRMJUAVZtKMRNBtgNKiQ-9NVbYkeGpYGOTnTUV0Hlz2CaGppoibRT582Bb4zwFXHVAbRtz5wD15kuDcw3xqddfA4oS6x0ZYM_nqSo2y5V6278a" />
</div>
</div>
<div className="sparkle-dot top-2 left-6"></div>
<div className="sparkle-dot top-12 right-4"></div>
<div className="sparkle-dot bottom-8 left-4"></div>
<div className="absolute top-3 right-3 size-7 bg-brand-red rounded-full flex items-center justify-center text-white shadow-lg">
<span className="material-symbols-outlined text-base font-black">check</span>
</div>
</div>
<span className="text-center text-[13px] font-bold tracking-wide uppercase text-brand-red">Tối giản</span>
</div>
<div className="flex flex-col gap-3 group">
<div className="relative aspect-square rounded-[24px] bg-white/60 border border-black/10 overflow-hidden active:scale-95 transition-all duration-300">
<div className="collage-preview w-full h-full grayscale-[20%] opacity-80">
<img alt="Classic 1" className="w-full h-full object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQzmwNw48H-KYSNCBU5elTvbAqofprRSSFhsIOnTPrbs6WrDQJ2tQSymtaGYQt60xtQ5P1taic2jxgzOZAfAGusIGpZGnCMVH6ZhW8QRDmGWvrTJ8T5nrK_IqJsCXj6P-l-PLoYG7bGXJ9yQ1855iZY_vce55e6Lh9cW4Fn6ZDkO_Vdah3UxYPEnZXUpIaSF85_BFQqsHGDZ0ydGMsOL1SGeyTO8s-9SWnwVqjh3BYlKeubWLD8zYvhIPllS19OG4zI0I023GKEQyi" />
<div className="w-full h-full bg-paper-gray rounded-lg"></div>
<img alt="Classic 2" className="w-full h-full object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaYbYgKNapxm3gV0YAv7WfsNwW3IK_JuAvOJ-dLYCeo6cGf65fRC2oR80CFWgsn5FJmHybtFJLKem6TWl9i5ZcNZSw5biTEwCpmEmMcAT4FwwV7AD7_hGzGyE_uKuTHU-aJnSBKj-RSJn72jafSgTwN0ucOgaBPkaRMJUAVZtKMRNBtgNKiQ-9NVbYkeGpYGOTnTUV0Hlz2CaGppoibRT582Bb4zwFXHVAbRtz5wD15kuDcw3xqddfA4oS6x0ZYM_nqSo2y5V6278a" />
<img alt="Classic 3" className="w-full h-full object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVSYVDxXMLuzrJd6mXE98c5H6UfDndJDLybhg5Rqe9PWkhogisygtt-YEM8QyLIhy_DKVU4cKapBF_6QicpexujmPKeUKforXvlYmlFCZMqIx1Ys5JuGYiZSXgWBSMvXgSC6ccdZ3j8GU-6P1nYYbk4pzXA9efLRS9hV0zyqeOKvH1scUK-4HGJg8HyEwu2qRfrrcGdE2sdHGVSMXe3DpqWypAALcdpvHzOw5MJ_SXJHxabngJd_15VpCKjEMOIl3T13vGTGxGsk6j" />
</div>
</div>
<span className="text-center text-[13px] font-medium tracking-wide uppercase opacity-50">Cổ điển</span>
</div>
<div className="flex flex-col gap-3 group">
<div className="relative aspect-square rounded-[24px] bg-black/5 border border-black/10 overflow-hidden active:scale-95 transition-all duration-300">
<div className="collage-preview w-full h-full brightness-75 opacity-70">
<img alt="Luxury 1" className="col-span-2 w-full h-full object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtFhLBrUmssVz8VlSAzsrLZeFzNQwqJPDEuGKdHiYyVz91VvjeAB9lBerN5Mzfht__ot69KfFJOHWKv_PA9DC5zHyH7vmHaZu2x5u64fmJogbNhm-x7pMX4ksUtV0WFc9PXkxLFz_56DhX67V3B_iQ1ClMK4JEE8zErDZhtRtXVAtFe9o0TfbAN93xxGUqNyI21v944-OJVhw67Vzy6h_dKUbQUwmWDCEqKWldF8Rc63zAVdo_G82wOeh95HS3fZls_qGT5rUsTm2c" />
<div className="w-full h-full bg-slate-800 rounded-lg"></div>
<div className="w-full h-full bg-slate-400 rounded-lg"></div>
</div>
</div>
<span className="text-center text-[13px] font-medium tracking-wide uppercase opacity-50">Công nghệ Luxury</span>
</div>
<div className="flex flex-col gap-3 group">
<div className="relative aspect-square rounded-[24px] bg-brand-red/5 border border-black/10 overflow-hidden active:scale-95 transition-all duration-300">
<div className="collage-preview w-full h-full contrast-125 opacity-70">
<div className="w-full h-full bg-brand-red/10 rounded-lg"></div>
<img alt="Spring 1" className="w-full h-full object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaYbYgKNapxm3gV0YAv7WfsNwW3IK_JuAvOJ-dLYCeo6cGf65fRC2oR80CFWgsn5FJmHybtFJLKem6TWl9i5ZcNZSw5biTEwCpmEmMcAT4FwwV7AD7_hGzGyE_uKuTHU-aJnSBKj-RSJn72jafSgTwN0ucOgaBPkaRMJUAVZtKMRNBtgNKiQ-9NVbYkeGpYGOTnTUV0Hlz2CaGppoibRT582Bb4zwFXHVAbRtz5wD15kuDcw3xqddfA4oS6x0ZYM_nqSo2y5V6278a" />
<img alt="Spring 2" className="col-span-2 w-full h-full object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtFhLBrUmssVz8VlSAzsrLZeFzNQwqJPDEuGKdHiYyVz91VvjeAB9lBerN5Mzfht__ot69KfFJOHWKv_PA9DC5zHyH7vmHaZu2x5u64fmJogbNhm-x7pMX4ksUtV0WFc9PXkxLFz_56DhX67V3B_iQ1ClMK4JEE8zErDZhtRtXVAtFe9o0TfbAN93xxGUqNyI21v944-OJVhw67Vzy6h_dKUbQUwmWDCEqKWldF8Rc63zAVdo_G82wOeh95HS3fZls_qGT5rUsTm2c" />
</div>
</div>
<span className="text-center text-[13px] font-medium tracking-wide uppercase opacity-50">Khai xuân rực rỡ</span>
</div>
</div>
</div>
<div className="fixed bottom-0 left-0 w-full p-8 bg-gradient-to-t from-[#fcf9f5] via-[#fcf9f5]/90 to-transparent pt-16 z-50">
<button className="w-full bg-polarize-red text-white py-5 rounded-xl font-bold tracking-[0.3em] text-[14px] shadow-[0_12px_24px_-8px_rgba(200,16,46,0.6)] active:scale-[0.97] transition-all flex items-center justify-center gap-3" onClick={() => router.push('/them-trich-dan')}>
            TIẾP TỤC
            <span className="material-symbols-outlined text-xl font-bold">arrow_forward</span>
</button>
</div>
</div>

    </>
  );
}
