'use client';

import { useRouter } from 'next/navigation';

export default function LandingPagePage() {
  const router = useRouter();

  return (
    <>
      <style jsx global>{`

        @layer utilities {
            .bg-ruby-gradient {
                background: linear-gradient(160deg, #A3080C 0%, #D71921 100%);
            }
            .glass-pill {
                background: rgba(255, 255, 255, 0.08);
                backdrop-filter: blur(12px);
                border: 1px solid rgba(255, 255, 255, 0.1);
            }
            .glass-pill-active {
                background: rgba(255, 255, 255, 0.2);
                box-shadow: 0 0 20px rgba(255, 255, 255, 0.25);
                border: 1px solid rgba(255, 255, 255, 0.4);
            }
            .luxury-card-3d {
                background: rgba(255, 255, 255, 0.07);
                backdrop-filter: blur(25px);
                border: 1px solid rgba(255, 255, 255, 0.12);
                box-shadow: 0 30px 60px -12px rgba(0, 0, 0, 0.45);
            }
            .poster-shine {
                position: absolute;
                top: 0; left: -150%;
                width: 100%; height: 100%;
                background: linear-gradient(105deg, transparent, rgba(255,255,255,0.2), transparent);
                transform: skewX(-20deg);
                pointer-events: none;
            }
            .diamond-sparkle {
                position: absolute;
                background: radial-gradient(circle, #fff 10%, transparent 70%);
                filter: drop-shadow(0 0 10px rgba(255,255,255,0.8));
                pointer-events: none;
            }
            .gold-dust-particle {
                position: absolute;
                background: #FFD700;
                border-radius: 50%;
                opacity: 0.6;
                filter: blur(0.5px);
                pointer-events: none;
            }
            .btn-white-red {
                background: white;
                color: #A3080C;
                font-weight: 800;
                border-radius: 8px;
                padding: 6px 12px;
                font-size: 10px;
                letter-spacing: 0.05em;
                transition: all 0.2s;
            }
            .btn-outline-white {
                background: transparent;
                border: 1px solid rgba(255, 255, 255, 0.5);
                color: white;
                border-radius: 8px;
                padding: 6px 10px;
                transition: all 0.2s;
            }
        }
    

        body {
            min-height: 100dvh;
            -webkit-tap-highlight-color: transparent;
            background-attachment: fixed;
        }
        .grain-overlay {
            position: fixed;
            inset: 0;
            background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuBWLjZQUbdNISNwkCQeHKK3gMQcNo-pmoeblphHRlUZG2NtJq1PbRsqP-DVqYZPcaUGyA2a5-TDfdSAD1vrdUjiXptdeYKhnW6Y8Uh8ZlH-qM8GEtJzQVp4HcEgOkvVr0zOo1wZNAuGflJ2TG3Lv3JnG9MKiLJn1wPllcdHqQiptMoVkwkIQnOLA66AAN4W783bFC0rF2DQXi_nOi5ot7YHsMiDWK2kfF05rZQAyJuI38v1Kb6xes07iG-0VGsdr2hp-13lO39w6KYn);
            opacity: 0.06;
            pointer-events: none;
            z-index: 10;
        }
        .center-glow {
            position: fixed;
            top: 45%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 100%;
            height: 80%;
            background: radial-gradient(circle, rgba(255, 255, 255, 0.22) 0%, transparent 70%);
            pointer-events: none;
            z-index: 1;
        }
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
        .firework-burst {
            position: absolute;
            width: 4px;
            height: 4px;
            background: white;
            border-radius: 50%;
            box-shadow: 0 0 15px 2px rgba(255,255,255,0.9);
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="grain-overlay"></div>
<div className="center-glow"></div>
<div className="fixed inset-0 pointer-events-none z-[5]">
<div className="diamond-sparkle w-1 h-1 top-[15%] left-[10%]"></div>
<div className="diamond-sparkle w-2 h-2 top-[25%] right-[20%]"></div>
<div className="diamond-sparkle w-1.5 h-1.5 top-[45%] left-[30%]"></div>
<div className="diamond-sparkle w-2 h-2 top-[65%] right-[15%]"></div>
<div className="diamond-sparkle w-1 h-1 bottom-[20%] left-[40%]"></div>
<div className="gold-dust-particle w-1 h-1 top-[10%] left-[80%]"></div>
<div className="gold-dust-particle w-0.5 h-0.5 top-[30%] left-[15%]"></div>
<div className="gold-dust-particle w-1.5 h-1.5 top-[50%] right-[40%]"></div>
<div className="gold-dust-particle w-1 h-1 bottom-[40%] left-[10%]"></div>
<div className="gold-dust-particle w-0.5 h-0.5 bottom-[25%] right-[5%]"></div>
<div className="gold-dust-particle w-1 h-1 bottom-[10%] left-[50%]"></div>
<div className="absolute top-[20%] left-[20%]">
<div className="firework-burst"></div>
<div className="firework-burst translate-x-10 -translate-y-4 scale-75 opacity-50"></div>
</div>
<div className="absolute top-[15%] right-[25%]">
<div className="firework-burst scale-110"></div>
<div className="firework-burst -translate-x-8 translate-y-6 scale-50 opacity-40"></div>
</div>
</div>
<div className="fixed top-0 left-0 w-full h-11 flex items-center justify-between px-8 z-[110] bg-transparent">
<div className="text-white font-semibold text-sm">9:41</div>
<div className="flex items-center gap-1.5">
<span className="material-symbols-outlined text-[16px]">signal_cellular_4_bar</span>
<span className="material-symbols-outlined text-[16px]">wifi</span>
<span className="material-symbols-outlined text-[18px]">battery_full</span>
</div>
</div>
<header className="fixed top-11 left-0 w-full h-16 flex items-center justify-between px-6 z-[100]">
<button className="w-11 h-11 flex items-center justify-center rounded-full glass-pill border-white/20" onClick={() => router.push("DRAWER")}>
<span className="material-symbols-outlined text-white text-2xl">menu</span>
</button>
<div className="flex flex-col items-center">
<h1 className="text-[11px] tracking-[0.3em] uppercase font-bold text-white/90">Di Động Việt</h1>
<h2 className="text-base font-extrabold tracking-[0.15em] uppercase">Luxury Loyalty</h2>
</div>
<button className="w-11 h-11 flex items-center justify-center rounded-full glass-pill border-white/20" onClick={() => router.push("/gio-hang")}>
<span className="material-symbols-outlined text-white text-[22px]">shopping_cart</span>
</button>
</header>
<main className="pt-28 pb-32 relative z-20">
<nav className="flex gap-4 overflow-x-auto px-6 no-scrollbar mb-10">
<button className="flex items-center gap-2.5 px-6 py-3 rounded-full glass-pill-active shrink-0" onClick={() => console.log('Filter Category')}>
<span className="material-symbols-outlined text-[20px]">smartphone</span>
<span className="text-[13px] font-bold">Điện thoại</span>
</button>
<button className="flex items-center gap-2.5 px-6 py-3 rounded-full glass-pill shrink-0 opacity-80" onClick={() => console.log('Filter Category')}>
<span className="material-symbols-outlined text-[20px]">tablet_mac</span>
<span className="text-[13px] font-medium">Tablet</span>
</button>
<button className="flex items-center gap-2.5 px-6 py-3 rounded-full glass-pill shrink-0 opacity-80" onClick={() => console.log('Filter Category')}>
<span className="material-symbols-outlined text-[20px]">laptop_mac</span>
<span className="text-[13px] font-medium">Mac</span>
</button>
<button className="flex items-center gap-2.5 px-6 py-3 rounded-full glass-pill shrink-0 opacity-80" onClick={() => console.log('Filter Category')}>
<span className="material-symbols-outlined text-[20px]">watch</span>
<span className="text-[13px] font-medium">Đồng hồ</span>
</button>
<button className="flex items-center gap-2.5 px-6 py-3 rounded-full glass-pill shrink-0 opacity-80" onClick={() => console.log('Filter Category')}>
<span className="material-symbols-outlined text-[20px]">headphones</span>
<span className="text-[13px] font-medium">Âm thanh</span>
</button>
</nav>
<section className="px-6 mb-12">
<div className="relative w-full aspect-[4/5] rounded-[24px] overflow-hidden luxury-card-3d group">
<img alt="iPhone 15 Pro Max Silver 3D Render" className="absolute inset-0 w-full h-full object-cover scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCH1Nws-kgsbffULsL0O_KpOk58mAUhCnbRJfF8J-sabfdeJFyr_TfBN_oovhFHLioXOLJ6jHSamaal5_oid_7Lvpvdhy2fsWb-wQ4--mhXAfOnjaHZyhobAxb_oHGZULOOQwl4hEb6QVyeiS8YdY2NxntPm6sdG2lSOODC2b9WIVTDcbHnAwCCroM79GWHLbPbsBzUBRJOilEqH1-b1SIbBTj0V5FmZnT7Eslw_K0w13e9I7b1s2zuGxRp99qe5Qz6ePofASM4oIfg" />
<div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>
<div className="absolute bottom-10 left-8 right-8">
<span className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-[10px] font-bold uppercase tracking-[0.2em] mb-4 inline-block text-gold-dust">New Arrival</span>
<h2 className="text-4xl font-light leading-tight tracking-tight">Vẻ đẹp của <br /><span className="font-extrabold italic">Kim Loại & Kính</span></h2>
<p className="text-[15px] text-white/80 mt-4 font-medium leading-relaxed">Trải nghiệm iPhone 15 Pro Max Bạc <br />với độ hoàn thiện tinh xảo nhất.</p>
<div className="mt-8 flex gap-3">
<button className="btn-white-red uppercase" onClick={() => router.push("/dat-hang")}>MUA NGAY</button>
<button className="btn-outline-white flex items-center justify-center" onClick={() => router.push("/gio-hang")}>
<span className="material-symbols-outlined text-[18px]">add_shopping_cart</span>
</button>
</div>
</div>
</div>
</section>
<section className="px-6 space-y-8 pb-10">
<div className="flex items-center justify-between mb-2">
<h3 className="text-xs font-bold uppercase tracking-[0.25em] text-white/60">Sản phẩm tiêu điểm</h3>
<span className="text-[10px] font-bold uppercase tracking-widest text-white/40 border-b border-white/20 pb-0.5">Tất cả</span>
</div>
<div className="relative w-full h-60 rounded-[24px] luxury-card-3d overflow-hidden flex items-center p-8">
<div className="poster-shine"></div>
<div className="flex-1 relative z-10">
<span className="text-[10px] font-bold text-white/50 tracking-widest uppercase mb-1 block">Ultra Premium</span>
<h4 className="text-2xl font-extrabold tracking-tight">iPhone 15 Pro Max</h4>
<p className="text-xs text-white/70 mt-2 max-w-[140px]">Titanium Bạc, phản chiếu ánh sáng tinh tế.</p>
<div className="mt-3">
<span className="text-lg font-bold">34.990.000đ</span>
</div>
<div className="mt-4 flex gap-2">
<button className="btn-white-red !text-[9px]" onClick={() => router.push("/dat-hang")}>MUA NGAY</button>
<button className="btn-outline-white !p-1.5 flex items-center justify-center" onClick={() => router.push("/gio-hang")}>
<span className="material-symbols-outlined text-[16px]">shopping_cart</span>
</button>
</div>
</div>
<div className="w-32 h-32 relative flex items-center justify-center">
<img alt="iPhone 15 Pro Max 3D" className="w-full h-full object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.7)] -rotate-[12deg]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCImS5AHdj1m1JoNdddQEn6lNiPzqc8JTAYMk0oi89xvEFf793b1ywh9F_LYPKzMVkrqIRkT55AfefrDXWx-A9gVE6IUSQHJyV_NjXeiNujgulodD4hePz6nXfPSAbkg89TresxOcrLY8Em8BJz_oSCdMDNmS9kX_kKhPDFcpXrGIls4OZ7GXa0A9npvN6saEfB-6ZnLW28UOyp4t7ENd5paBVkQbr2zA5IaXyy6UfvULTxBeoOUBFZQY2WdXthTbBwyLRln7baBzhk" />
</div>
</div>
<div className="relative w-full h-60 rounded-[24px] luxury-card-3d overflow-hidden flex items-center p-8">
<div className="poster-shine" style={{ left: "auto", right: "-150%", transform: "skewX(20deg)" }}></div>
<div className="w-36 h-36 relative flex items-center justify-center">
<img alt="MacBook Pro 3D" className="w-full h-full object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.7)] rotate-[6deg]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCg4ct5RTUY07aaTva0m4am1bb8YcRm-LCtrGu_8jA6_BCWITlQkLgfgpUSgZvoPEp0nR7qNctOs5ODyJyb5n_k6IMwpK_k4egWP6S3JLs7VaHzxhHalq9U5J994-3UUtJtl4r5P80FiR-E64-jJqXLcn0XXpLNhugU2_eE0x5LuQhHI4xIREq1-uuXVZl2JKqohQv8datLjp8tqHZRbOulVJybi-pI2RYPQqAr2PGUIMPsykLtUZCPs5bu1mT4p7r90pKfgBpBQVGe" />
</div>
<div className="flex-1 text-right relative z-10">
<span className="text-[10px] font-bold text-white/50 tracking-widest uppercase mb-1 block">Powerhouse</span>
<h4 className="text-2xl font-extrabold tracking-tight">MacBook Pro</h4>
<p className="text-xs text-white/70 mt-2 ml-auto max-w-[140px]">Vỏ nhôm nguyên khối, chip M3 Series.</p>
<div className="mt-3">
<span className="text-lg font-bold">42.990.000đ</span>
</div>
<div className="mt-4 flex gap-2 justify-end">
<button className="btn-outline-white !p-1.5 flex items-center justify-center" onClick={() => router.push("/gio-hang")}>
<span className="material-symbols-outlined text-[16px]">shopping_cart</span>
</button>
<button className="btn-white-red !text-[9px]" onClick={() => router.push("/dat-hang")}>MUA NGAY</button>
</div>
</div>
</div>
<div className="relative w-full h-60 rounded-[24px] luxury-card-3d overflow-hidden flex items-center p-8">
<div className="poster-shine"></div>
<div className="flex-1 relative z-10">
<span className="text-[10px] font-bold text-white/50 tracking-widest uppercase mb-1 block">Audio Art</span>
<h4 className="text-2xl font-extrabold tracking-tight">AirPods Max</h4>
<p className="text-xs text-white/70 mt-2 max-w-[140px]">Thiết kế lưới kim loại, chất âm Studio.</p>
<div className="mt-3">
<span className="text-lg font-bold">12.490.000đ</span>
</div>
<div className="mt-4 flex gap-2">
<button className="btn-white-red !text-[9px]" onClick={() => router.push("/dat-hang")}>MUA NGAY</button>
<button className="btn-outline-white !p-1.5 flex items-center justify-center" onClick={() => router.push("/gio-hang")}>
<span className="material-symbols-outlined text-[16px]">shopping_cart</span>
</button>
</div>
</div>
<div className="w-32 h-32 relative flex items-center justify-center">
<img alt="AirPods Max 3D" className="w-full h-full object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.7)] -rotate-3" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFnu-Y8fOA5xDMY1Vz8qQVf19Ge5g4YIS4jvAk26FspbjUGO9feNqjhqNAbNABj5sEE71o5Zx5iDFnIfhD-AFk3TXufeAAh17SevaK9kharw_1T9FGVyXiN_-y7DV9zYtXi1cgUynVVIqqBvyWCZ66LJXbyTOaiELdpwaViVkxY8IoaR86aCzqWAVy2NgOZKPTFridcQ95l4YdxPuoLVT26a7eJU6Ax6ljtmIYoq9i-kKoqhOAWhbwM__Zw905XqC91qKYzYB1zTXi" />
</div>
</div>
</section>
</main>
<nav className="fixed bottom-0 left-0 w-full h-24 bg-luxury-red border-t border-white/5 flex items-center justify-around z-[100]">
<a className="flex flex-col items-center gap-1.5 py-2 w-full" href="#" onClick={(e) => { e.preventDefault(); router.push("/landing-page"); }}>
<span className="material-symbols-outlined text-[30px] text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] fill-current">home</span>
<span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-white">Home</span>
<div className="w-8 h-[2.5px] bg-white rounded-full mt-0.5 shadow-[0_0_8px_rgba(255,255,255,0.5)]"></div>
</a>
<a className="flex flex-col items-center gap-1.5 py-2 w-full opacity-40 hover:opacity-100 transition-opacity" href="#" onClick={(e) => { e.preventDefault(); router.push("/uu-dai"); }}>
<span className="material-symbols-outlined text-[30px]">local_offer</span>
<span className="text-[10px] font-bold uppercase tracking-[0.15em]">Ưu đãi</span>
<div className="w-6 h-[2px] bg-transparent mt-0.5"></div>
</a>
<a className="flex flex-col items-center gap-1.5 py-2 w-full opacity-40 hover:opacity-100 transition-opacity" href="#" onClick={(e) => { e.preventDefault(); router.push("/qua-tich-luy"); }}>
<span className="material-symbols-outlined text-[30px]">redeem</span>
<span className="text-[10px] font-bold uppercase tracking-[0.15em]">Quà</span>
<div className="w-6 h-[2px] bg-transparent mt-0.5"></div>
</a>
<a className="flex flex-col items-center gap-1.5 py-2 w-full opacity-40 hover:opacity-100 transition-opacity" href="#" onClick={(e) => { e.preventDefault(); router.push("/tai-khoan"); }}>
<span className="material-symbols-outlined text-[30px]">person</span>
<span className="text-[10px] font-bold uppercase tracking-[0.15em]">Tài khoản</span>
<div className="w-6 h-[2px] bg-transparent mt-0.5"></div>
</a>
</nav>
<div className="fixed bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/20 rounded-full z-[101]"></div>

    </>
  );
}
