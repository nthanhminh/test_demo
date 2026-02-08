'use client';

import { useRouter } from 'next/navigation';

export default function DiaDiemGanBanPage() {
  const router = useRouter();

  return (
    <>
      <style jsx global>{`

        @layer base {
            body {
                @apply font-display text-white;
                background: linear-gradient(to bottom, #A3080C, #D71921);
                min-height: 100dvh;
            }
        }
        .grain-texture {
            background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuCYbUkvonaZl48UDy9VfPohKcdKs6HQwCn0wU_0ms05875MsGv8WJwn_-3e1BHTo-kpqtCuG25UwPsStowgXj6jBdzP9Nd5XI5b2lR8hzD8XdAzXNsXrZGl92WAvaX-sQRwoCQb5gVkABdEak1cpgf4dzO9CjfD7mo8Xwk5FdhjAdRvSXjV3D8lLjbyh6VcvZgkUFjbV2glX71-weHgviP3oyhlh4oZ9sl1QKOt81F4aKr8oFgfUg9JoOin3k6pSQs4S7-lDnLFdyvj);
            opacity: 0.08;
            pointer-events: none;
        }
        .luxury-glass {
            background: rgba(255, 255, 255, 0.06);
            backdrop-filter: blur(16px);
            border: 0.5px solid rgba(255, 255, 255, 0.15);
            box-shadow: 0 4px 30px rgba(0, 0, 0, 0.2);
        }
        .luxury-glass-premium {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.25);
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3), inset 0 0 15px rgba(255, 255, 255, 0.05);
        }
        .map-gradient-overlay {
            background: linear-gradient(180deg, rgba(163, 8, 12, 0) 0%, rgba(163, 8, 12, 0.3) 50%, rgba(163, 8, 12, 0.9) 100%);
        }.map-container {
            background-color: #1e0304;
            position: relative;
        }
        .map-grid-detailed {
            background-image: 
                linear-gradient(rgba(255,255,255,0.08) 1.5px, transparent 1.5px),
                linear-gradient(90deg, rgba(255,255,255,0.08) 1.5px, transparent 1.5px);
            background-size: 50px 50px;
        }
        .map-roads {
            stroke: rgba(255, 255, 255, 0.15);
            stroke-width: 2;
            fill: none;
        }
        .map-roads-major {
            stroke: rgba(255, 255, 255, 0.3);
            stroke-width: 4;
            fill: none;
        }.tech-marker-glow {
            filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.9));
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="fixed inset-0 grain-texture z-0"></div>
<div className="relative flex min-h-screen w-full flex-col max-w-md mx-auto z-10">
<div className="flex items-center p-4 pb-4 justify-between sticky top-0 z-50 bg-polar-red-top/95 backdrop-blur-xl border-b border-white/10">
<div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors cursor-pointer" onClick={() => router.back()}><span className="material-symbols-outlined text-white text-xl">arrow_back_ios_new</span>
</div>
<h2 className="text-white text-lg font-extrabold leading-tight tracking-widest flex-1 text-center pr-10">ĐỊA ĐIỂM GẦN BẠN</h2>
</div>
<div className="relative w-full h-[400px] map-container overflow-hidden">
<div className="absolute inset-0 map-grid-detailed opacity-30"></div>
<svg className="absolute inset-0 w-full h-full opacity-60" preserveAspectRatio="none" viewBox="0 0 400 400">
<path className="map-roads" d="M0 120 L400 150 M0 280 L400 240 M120 0 L150 400 M320 0 L290 400"></path>
<path className="map-roads-major" d="M0 50 Q 200 80 400 40 M200 0 C 220 150 180 250 200 400"></path>
<rect fill="rgba(255,255,255,0.05)" height="30" stroke="rgba(255,255,255,0.2)" stroke-width="1" width="40" x="230" y="100"></rect>
<rect fill="rgba(255,255,255,0.05)" height="40" stroke="rgba(255,255,255,0.2)" stroke-width="1" width="60" x="50" y="300"></rect>
</svg>
<div className="absolute inset-0 pointer-events-none">
<div className="absolute top-[40%] left-[48%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
<div className="relative group pointer-events-auto cursor-pointer flex flex-col items-center">
<div className="tech-marker-glow relative flex items-center justify-center">
<span className="material-symbols-outlined text-white text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
<div className="absolute top-[12px] size-2.5 bg-[#D71921] rounded-full border border-white/50 shadow-inner"></div>
</div>
<div className="mt-1 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full border border-white/50 shadow-2xl">
<span className="text-[10px] font-black text-[#A3080C] uppercase tracking-wider">LÊ HỒNG PHONG</span>
</div>
</div>
</div>
<div className="absolute top-[25%] left-[75%] -translate-x-1/2 -translate-y-1/2">
<div className="relative flex items-center justify-center opacity-80 scale-90">
<span className="material-symbols-outlined text-white text-4xl drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
<div className="absolute top-[10px] size-1.5 bg-[#D71921] rounded-full"></div>
</div>
</div>
<div className="absolute top-[65%] left-[60%] -translate-x-1/2 -translate-y-1/2">
<div className="relative flex items-center justify-center opacity-60 scale-75">
<span className="material-symbols-outlined text-white text-4xl drop-shadow-[0_0_5px_rgba(255,255,255,0.4)]" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
<div className="absolute top-[10px] size-1.5 bg-[#D71921] rounded-full"></div>
</div>
</div>
<div className="absolute top-[55%] left-[25%] -translate-x-1/2 -translate-y-1/2">
<div className="relative">
<div className="absolute -inset-4 bg-blue-400/20 rounded-full animate-pulse"></div>
<div className="size-4 bg-white rounded-full border-[3px] border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.8)] relative z-10"></div>
</div>
</div>
</div>
<div className="absolute inset-0 map-gradient-overlay"></div>
</div>
<div className="relative -mt-16 px-4 pb-12 z-10">
<div className="flex items-center justify-between mb-6 px-1">
<h3 className="text-white text-xl font-extrabold tracking-tight">Danh sách cửa hàng</h3>
<div className="flex items-center gap-1.5 text-[11px] font-extrabold text-white bg-white/10 px-4 py-2 rounded-full border border-white/20 backdrop-blur-md hover:bg-white/20 transition-colors cursor-pointer uppercase tracking-widest">
<span className="material-symbols-outlined text-[14px]">tune</span>
                    Khu vực
                </div>
</div>
<div className="flex flex-col gap-4">
<div className="luxury-glass-premium flex flex-col gap-4 p-5 rounded-[2.5rem] relative overflow-hidden">
<div className="absolute top-0 right-0">
<div className="bg-gradient-to-r from-silver-premium to-white text-[#A3080C] text-[10px] font-black px-6 py-2 rounded-bl-2xl uppercase tracking-[0.2em] shadow-lg border-l border-b border-white/30 flex items-center gap-1.5">
<span className="size-1.5 bg-[#A3080C] rounded-full"></span>
                            Gần nhất
                        </div>
</div>
<div className="flex items-start gap-4">
<div className="size-14 rounded-2xl bg-white/15 flex items-center justify-center shrink-0 border border-white/30 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
<span className="material-symbols-outlined text-white text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>storefront</span>
</div>
<div className="flex-1 pr-14">
<p className="text-white text-lg font-extrabold leading-tight">Hệ Thống - Lê Hồng Phong</p>
<p className="text-white/70 text-sm mt-1 leading-snug font-medium">609 Lê Hồng Phong, P.10, Q.10</p>
<div className="flex items-center gap-2 mt-4">
<div className="flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-lg border border-white/10">
<span className="material-symbols-outlined text-white/90 text-[14px]">near_me</span>
<span className="text-white text-xs font-bold">1.2 km</span>
</div>
<span className="text-white/50 text-[11px] font-bold uppercase tracking-tighter">Mở cửa đến 21:30</span>
</div>
</div>
</div>
<div className="flex gap-3 pt-2">
<button className="flex-1 bg-white text-[#A3080C] text-sm font-black py-4 rounded-2xl transition-all active:scale-[0.97] shadow-xl uppercase tracking-wider" onClick={() => router.push("/dat-lich-bao-duong")}>
                            ĐẶT LỊCH NGAY
                        </button>
<button className="size-14 flex items-center justify-center bg-white/5 hover:bg-white/10 rounded-2xl border border-white/20 transition-colors group" onClick={() => console.log('Clicked: directions')}>
<span className="material-symbols-outlined text-white text-2xl group-active:scale-90 transition-transform">directions</span>
</button>
</div>
</div>
<div className="luxury-glass flex items-center gap-4 p-4 rounded-3xl border-white/10 hover:border-white/30 transition-all">
<div className="size-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/15">
<span className="material-symbols-outlined text-white/90 text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>storefront</span>
</div>
<div className="flex-1">
<p className="text-white text-[15px] font-bold">Hệ Thống - CMT8</p>
<p className="text-white/60 text-xs mt-0.5">324 Cách Mạng Tháng 8, Quận 3</p>
<div className="flex items-center gap-1 mt-2">
<span className="material-symbols-outlined text-white/50 text-[14px]">near_me</span>
<span className="text-white text-[10px] font-extrabold uppercase tracking-widest">2.5 km</span>
</div>
</div>
<button className="bg-white/10 hover:bg-white/20 text-white border border-white/20 text-[10px] font-black py-2.5 px-4 rounded-xl transition-all active:scale-95 uppercase tracking-tighter" onClick={() => console.log('Clicked: ĐẶT LỊCH')}>
                        ĐẶT LỊCH
                    </button>
</div>
<div className="luxury-glass flex items-center gap-4 p-4 rounded-3xl border-white/10 hover:border-white/30 transition-all">
<div className="size-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/15">
<span className="material-symbols-outlined text-white/90 text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>storefront</span>
</div>
<div className="flex-1">
<p className="text-white text-[15px] font-bold">Hệ Thống - Trần Quang Khải</p>
<p className="text-white/60 text-xs mt-0.5">79 Trần Quang Khải, Quận 1</p>
<div className="flex items-center gap-1 mt-2">
<span className="material-symbols-outlined text-white/50 text-[14px]">near_me</span>
<span className="text-white text-[10px] font-extrabold uppercase tracking-widest">3.8 km</span>
</div>
</div>
<button className="bg-white/10 hover:bg-white/20 text-white border border-white/20 text-[10px] font-black py-2.5 px-4 rounded-xl transition-all active:scale-95 uppercase tracking-tighter" onClick={() => console.log('Clicked: ĐẶT LỊCH')}>
                        ĐẶT LỊCH
                    </button>
</div>
<div className="mt-4 p-6 rounded-[2.5rem] bg-black/40 border border-white/10 flex items-center gap-5 relative overflow-hidden">
<div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-[40px] rounded-full"></div>
<div className="size-14 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
<span className="material-symbols-outlined text-white text-3xl drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">workspace_premium</span>
</div>
<div className="flex-1 relative z-10">
<p className="text-white/60 text-[10px] font-black uppercase tracking-[0.25em] mb-1">ƯU ĐÃI ĐỘC QUYỀN</p>
<p className="text-white text-[15px] font-bold leading-snug">Nhận 500 điểm khi check-in tại cửa hàng.</p>
</div>
</div>
<div className="mt-8 mb-8 text-center">
<a className="text-white font-black text-[11px] uppercase tracking-[0.2em] underline decoration-white/50 underline-offset-[10px] decoration-1 hover:decoration-white transition-all" href="#" onClick={(e) => { e.preventDefault(); router.push("/chinh-sach-bao-duong"); }} >
                        XEM CHÍNH SÁCH BẢO DƯỠNG
                    </a>
</div>
</div>
</div>
<div className="h-10"></div>
</div>

    </>
  );
}
