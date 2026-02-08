'use client';

import { useRouter } from 'next/navigation';

export default function BatDauSangTaoPage() {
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
                opacity: 0.12;
                pointer-events: none;
                z-index: 10;
            }
            .polarize-gradient {
                background: radial-gradient(circle at 10% 20%, rgba(163, 8, 12, 0.12) 0%, transparent 45%),
                            radial-gradient(circle at 90% 80%, rgba(215, 25, 33, 0.1) 0%, transparent 40%),
                            radial-gradient(circle at 50% 50%, rgba(163, 8, 12, 0.03) 0%, transparent 60%);
            }
            .red-velvet-tape {
                background: rgba(139, 26, 26, 0.85);
                backdrop-filter: blur(1px);
                box-shadow: 0 1px 3px rgba(0,0,0,0.2);
            }
            .shimmer-btn {
                background: linear-gradient(135deg, #A3080C 0%, #D71921 50%, #A3080C 100%);
                background-size: 200% auto;
                position: relative;
                overflow: hidden;
            }
            .shimmer-btn::after {
                content: "";
                position: absolute;
                top: -50%;
                left: -50%;
                width: 200%;
                height: 200%;
                background: linear-gradient(
                    to bottom right,
                    transparent,
                    transparent,
                    rgba(255, 255, 255, 0.3),
                    transparent,
                    transparent
                );
                transform: rotate(45deg);
                pointer-events: none;
            }
            .image-shadow {
                box-shadow: 0 15px 35px -5px rgba(0,0,0,0.15);
            }
            .approved-stamp {
                border: 2px solid #A3080C;
                color: #A3080C;
                font-weight: 900;
                padding: 2px 8px;
                border-radius: 4px;
                transform: rotate(-15deg);
                font-family: 'Public Sans', sans-serif;
                opacity: 0.8;
                text-transform: uppercase;
                letter-spacing: 1px;
                display: inline-block;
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

<div className="relative h-screen w-full flex flex-col paper-texture film-grain polarize-gradient">
<div className="relative z-50 flex items-center justify-between p-6">
<button className="flex items-center justify-center size-10 rounded-full border border-black/10 bg-white/30 backdrop-blur-md active:scale-90 transition-transform" onClick={() => console.log('Clicked: close')}>
<span className="material-symbols-outlined text-xl font-light">close</span>
</button>
<div className="flex flex-col items-center">
<span className="text-[10px] font-semibold tracking-[0.3em] uppercase opacity-40">Di Động Việt Loyalty</span>
<span className="text-[12px] font-serif italic">Vision Board Creator</span>
</div>
<button className="flex items-center justify-center size-10 rounded-full border border-black/10 bg-white/30 backdrop-blur-md active:scale-90 transition-transform" onClick={() => console.log('Clicked: settings')}>
<span className="material-symbols-outlined text-xl font-light text-ddv-red opacity-80">settings</span>
</button>
</div>
<div className="flex-1 relative flex items-center justify-center overflow-hidden">
<div className="absolute z-10 text-center pointer-events-none">
<h1 className="font-serif text-[120px] leading-none opacity-[0.05] tracking-widest italic select-none">VISION</h1>
<div className="font-serif text-5xl italic -mt-10 tracking-tight text-ddv-red/20">Future Tech</div>
</div>
<div className="relative w-full h-full max-w-sm mx-auto">
<div className="absolute top-[8%] left-[5%] w-36 rotate-[-8deg] z-20">
<div className="red-velvet-tape absolute -top-2 left-1/2 -translate-x-1/2 h-4 w-14 z-30 transform rotate-2"></div>
<div className="bg-white p-2 pb-6 image-shadow border border-black/5">
<img alt="Modern Electric Car" className="w-full h-32 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVSYVDxXMLuzrJd6mXE98c5H6UfDndJDLybhg5Rqe9PWkhogisygtt-YEM8QyLIhy_DKVU4cKapBF_6QicpexujmPKeUKforXvlYmlFCZMqIx1Ys5JuGYiZSXgWBSMvXgSC6ccdZ3j8GU-6P1nYYbk4pzXA9efLRS9hV0zyqeOKvH1scUK-4HGJg8HyEwu2qRfrrcGdE2sdHGVSMXe3DpqWypAALcdpvHzOw5MJ_SXJHxabngJd_15VpCKjEMOIl3T13vGTGxGsk6j" />
</div>
</div>
<div className="absolute top-[12%] right-[5%] w-44 rotate-[5deg] z-10">
<div className="red-velvet-tape absolute -top-1 right-4 h-3 w-12 z-30 opacity-90 rotate-[-5deg]"></div>
<div className="bg-white p-2 pb-8 image-shadow border border-black/5">
<img alt="Premium Laptop" className="w-full h-36 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQzmwNw48H-KYSNCBU5elTvbAqofprRSSFhsIOnTPrbs6WrDQJ2tQSymtaGYQt60xtQ5P1taic2jxgzOZAfAGusIGpZGnCMVH6ZhW8QRDmGWvrTJ8T5nrK_IqJsCXj6P-l-PLoYG7bGXJ9yQ1855iZY_vce55e6Lh9cW4Fn6ZDkO_Vdah3UxYPEnZXUpIaSF85_BFQqsHGDZ0ydGMsOL1SGeyTO8s-9SWnwVqjh3BYlKeubWLD8zYvhIPllS19OG4zI0I023GKEQyi" />
</div>
<div className="absolute -bottom-4 -left-2 z-50">
<div className="approved-stamp text-[10px]">APPROVED</div>
</div>
</div>
<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 z-40 rotate-[-1deg]">
<div className="relative bg-white p-3 pb-10 image-shadow border border-black/5">
<img alt="iPhone 15 Pro Max Silver" className="w-full h-72 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtFhLBrUmssVz8VlSAzsrLZeFzNQwqJPDEuGKdHiYyVz91VvjeAB9lBerN5Mzfht__ot69KfFJOHWKv_PA9DC5zHyH7vmHaZu2x5u64fmJogbNhm-x7pMX4ksUtV0WFc9PXkxLFz_56DhX67V3B_iQ1ClMK4JEE8zErDZhtRtXVAtFe9o0TfbAN93xxGUqNyI21v944-OJVhw67Vzy6h_dKUbQUwmWDCEqKWldF8Rc63zAVdo_G82wOeh95HS3fZls_qGT5rUsTm2c" />
<div className="absolute bottom-2 right-4 font-handwriting text-xl text-ddv-red/60">my lifestyle tech</div>
</div>
<div className="red-velvet-tape absolute -bottom-3 -right-4 h-5 w-20 rotate-[20deg] z-50"></div>
<div className="red-velvet-tape absolute -top-3 -left-3 h-4 w-12 rotate-[-45deg] z-50 opacity-70"></div>
</div>
<div className="absolute bottom-[20%] left-[8%] w-32 rotate-[-15deg] z-30">
<div className="bg-white p-2 pb-4 image-shadow border border-black/5">
<img alt="Accessories" className="w-full h-24 object-cover grayscale-[30%]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaYbYgKNapxm3gV0YAv7WfsNwW3IK_JuAvOJ-dLYCeo6cGf65fRC2oR80CFWgsn5FJmHybtFJLKem6TWl9i5ZcNZSw5biTEwCpmEmMcAT4FwwV7AD7_hGzGyE_uKuTHU-aJnSBKj-RSJn72jafSgTwN0ucOgaBPkaRMJUAVZtKMRNBtgNKiQ-9NVbYkeGpYGOTnTUV0Hlz2CaGppoibRT582Bb4zwFXHVAbRtz5wD15kuDcw3xqddfA4oS6x0ZYM_nqSo2y5V6278a" />
</div>
</div>
<div className="absolute bottom-[28%] right-[8%] max-w-[130px] z-50">
<p className="font-handwriting text-2xl leading-tight text-velvet-red italic">
                        "Innovation in every detail"
                    </p>
</div>
<div className="absolute top-[45%] left-[2%] z-50 bg-[#e9e4d9] px-3 py-1 text-[10px] tracking-[0.2em] uppercase font-bold text-ddv-red border border-black/5 shadow-sm rotate-[-90deg] origin-left">
                    EDITION 2026
                </div>
</div>
</div>
<div className="relative z-50 p-8 pt-0 flex flex-col items-center">
<div className="flex gap-10 mb-8 items-center">
<button className="flex flex-col items-center gap-1 group" onClick={() => console.log('Clicked: add_photo_alternate Tải ảnh')}>
<div className="size-12 rounded-full border border-black/5 bg-white/40 flex items-center justify-center group-active:scale-90 transition-transform">
<span className="material-symbols-outlined text-[20px] font-light">add_photo_alternate</span>
</div>
<span className="text-[10px] font-medium tracking-wide opacity-60 uppercase">Tải ảnh</span>
</button>
<button className="flex flex-col items-center gap-1 group" onClick={() => console.log('Clicked: auto_awesome Tùy chỉnh')}>
<div className="size-12 rounded-full border border-black/5 bg-white/40 flex items-center justify-center group-active:scale-90 transition-transform">
<span className="material-symbols-outlined text-[20px] font-light">auto_awesome</span>
</div>
<span className="text-[10px] font-medium tracking-wide opacity-60 uppercase">Tùy chỉnh</span>
</button>
<button className="flex flex-col items-center gap-1 group" onClick={() => console.log('Clicked: palette Chủ đề')}>
<div className="size-12 rounded-full border border-black/5 bg-white/40 flex items-center justify-center group-active:scale-90 transition-transform">
<span className="material-symbols-outlined text-[20px] font-light">palette</span>
</div>
<span className="text-[10px] font-medium tracking-wide opacity-60 uppercase">Chủ đề</span>
</button>
</div>
<button className="shimmer-btn w-full text-white py-5 rounded-full font-semibold tracking-[0.25em] text-[13px] shadow-[0_15px_30px_-10px_rgba(163,8,12,0.5)] active:scale-[0.98] transition-all flex items-center justify-center gap-2" onClick={() => router.push('/chon-phong-cach')}>
                BẮT ĐẦU SÁNG TẠO
                <span className="material-symbols-outlined text-lg">edit_note</span>
</button>
<p className="mt-6 text-[11px] font-light opacity-50 text-center max-w-[240px]">
                Thiết kế bản sắc đa phong cách cùng hệ sinh thái công nghệ đỉnh cao.
            </p>
</div>
<div className="absolute inset-0 pointer-events-none z-0">
<div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-ddv-red/[0.03] to-transparent"></div>
<div className="absolute bottom-0 left-0 w-full h-80 bg-gradient-to-t from-white/40 to-transparent"></div>
</div>
</div>

    </>
  );
}
