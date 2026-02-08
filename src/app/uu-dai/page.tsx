'use client';

import { useRouter } from 'next/navigation';

export default function UuDaiPage() {
  const router = useRouter();

  return (
    <>
      <style jsx global>{`

        :root {
            --polar-red: #B00000;
            --deep-red: #8B0000;
            --charcoal-grey: #2F2F2F;
            --metallic-silver: #E2E2E2;
            --silver-glow: rgba(226, 226, 226, 0.4);
            --emerald-green: #50C878;
            --neon-green: #39FF14;
            --cyan-accent: #A8DADC;
        }
        body {
            font-family: "Inter", sans-serif;
            background: radial-gradient(circle at center, #D00000 0%, var(--polar-red) 100%);
            -webkit-tap-highlight-color: transparent;
        }
        .soft-light-bloom {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 80vw;
            height: 80vw;
            background: radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0) 70%);
            filter: blur(60px);
            z-index: 0;
            pointer-events: none;
        }
        .grainy-bg {
            background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuD5mgVGsbOYz89IyWPpD246_KsZcmmRbYkpLA9b57vLztxYnHZfbg5wYB9C0uyKorxTAusyYfn7t5mNCt-asd6bJW05EEbsCyOYxFcv_oEFgprCavnscRklS0XzhU3tNXgUwacNvnXDsVz_kj8p-WFy953la7t2GKX4kKCLngBNiu9oxQ1l19NtXih5zCJf1UNT5VHd1wWPCxZr7qXCNEHEN1P1I6XufsRyonIrQKUU84FyVCqiC-h5u5RS4bb8kmMwYTV-ASgZ0dyB);
            filter: contrast(150%) brightness(100%);
            opacity: 0.12;
            pointer-events: none;
        }
        .shimmer-overlay {
            background: linear-gradient(
                110deg,
                rgba(255, 255, 255, 0) 0%,
                rgba(255, 255, 255, 0.02) 45%,
                rgba(255, 255, 255, 0.05) 50%,
                rgba(255, 255, 255, 0.02) 55%,
                rgba(255, 255, 255, 0) 100%
            );
            background-size: 200% 100%;
        }
        .glass-card {
            background: rgba(255, 255, 255, 0.06);
            backdrop-filter: blur(25px);
            -webkit-backdrop-filter: blur(25px);
            border: 0.5px solid rgba(255, 255, 255, 0.25);
            box-shadow: 
                0 30px 60px rgba(0, 0, 0, 0.35), 
                inset 0 0 15px rgba(255, 255, 255, 0.1),
                inset 0 0 2px rgba(255, 255, 255, 0.2);
        }
        .silver-border {
            border: 1px solid rgba(226, 226, 226, 0.3);
            box-shadow: 0 0 12px rgba(226, 226, 226, 0.1);
        }
        .product-halo {
            background: radial-gradient(circle, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0) 70%);
            filter: blur(15px);
        }
        .urgency-bar {
            background: linear-gradient(90deg, var(--neon-green) 0%, #FF4D4D 100%);
        }
        .btn-luxury-white {
            background: #FFFFFF;
            color: var(--deep-red);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
        }
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .silver-text {
            background: linear-gradient(135deg, #FFFFFF 0%, #D1D1D1 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="fixed inset-0 grainy-bg z-0"></div>
<div className="fixed inset-0 shimmer-overlay z-0"></div>
<div className="soft-light-bloom"></div>
<div className="relative z-10 pb-44">
<header className="flex items-center justify-between p-6">
<button className="p-2 rounded-full bg-white/10" onClick={() => router.back()}>
<span className="material-symbols-outlined text-white">chevron_left</span>
</button>
<h1 className="text-xs font-bold tracking-[0.25em] uppercase silver-text">Ưu đãi Riêng Bạn</h1>
<button className="p-2 rounded-full bg-white/10" onClick={() => console.log('Clicked: search')}>
<span className="material-symbols-outlined text-white">search</span>
</button>
</header>
<section className="px-6 py-4 flex flex-col gap-1">
<div className="flex items-center gap-2">
<span className="bg-[var(--charcoal-grey)] text-[var(--metallic-silver)] text-[9px] font-black px-2.5 py-1 rounded-sm border border-white/10 shadow-lg tracking-wider uppercase">Đặc quyền VIP</span>
<p className="text-sm font-medium tracking-wide text-white/70 uppercase">Chào bạn, Minh!</p>
</div>
<h2 className="text-3xl font-black mt-2 leading-tight tracking-tight silver-text uppercase">Siêu ưu đãi<br />chỉ dành cho bạn</h2>
</section>
<section className="px-4 mt-6">
<div className="glass-card rounded-[36px] p-6 relative overflow-hidden silver-border">
<div className="flex relative min-h-[190px]">
<div className="z-20 w-[55%] flex flex-col justify-start">
<div className="flex flex-wrap items-center gap-2 mb-4">
<span className="flex items-center gap-1 bg-white/10 text-[var(--metallic-silver)] font-bold text-[9px] px-2 py-1 rounded border border-white/20">
<span className="material-symbols-outlined text-[12px]">bolt</span> GIAO 2H
                            </span>
<span className="flex items-center gap-1 text-[var(--emerald-green)] font-bold text-[10px]">
<span className="material-symbols-outlined text-[14px] fill-current">check_circle</span> Sẵn hàng
                            </span>
</div>
<h4 className="text-xl font-extrabold mb-1 leading-tight silver-text">iPhone 15 Pro Max</h4>
<p className="text-white/50 text-xs font-medium mb-6">256GB - Silver Titanium</p>
<div className="flex flex-col gap-0 mt-auto">
<span className="text-2xl font-black text-white">31.490.000₫</span>
<span className="text-xs text-white/30 line-through">34.990.000₫</span>
</div>
</div>
<div className="absolute right-0 top-0 w-[45%] h-full flex items-center justify-center overflow-hidden">
<div className="relative w-full h-full flex items-center justify-center">
<div className="absolute product-halo w-32 h-32 rounded-full"></div>
<img alt="iPhone 15 Pro Max" className="relative z-10 object-contain w-full h-auto drop-shadow-[0_15px_30px_rgba(0,0,0,0.5)] brightness-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvNf7k1pFklYllpmUNcKSGUeLrDE1k-ZUEir_I_kI_uhT_d5A0a42XGeSVIAT_5N1vH2z2kwTynA-Oid5rN_Bt2Cw6V4ot6f5kRJW60FTctK4nuHDa4g25_msBl-BOTjSZQFSZafWV6gvt6rNhm_EtRGqaURl1YyLt3X7yor0tTRtJ1AC-Dcj_lj2Q301PammEqtc7jdXCRL-OekX0Hio5Q68fo0RipP_MczYppGjJfAp71zrD3WdN08pGjlHtoFD5394PPvCK8luR" />
</div>
</div>
</div>
<div className="h-4"></div>
<div className="mt-6 space-y-3 relative z-20">
<div className="flex justify-between items-end">
<div className="flex flex-col">
<span className="text-[9px] font-bold uppercase tracking-widest text-white/60 mb-1">Thời gian còn lại</span>
<span className="text-xs font-bold bg-white/10 px-2 py-0.5 rounded-md border border-white/20">02:45:12</span>
</div>
<div className="text-right">
<span className="text-[10px] font-black uppercase tracking-widest text-[var(--neon-green)]">SẮP HẾT HẠN</span>
<p className="text-[9px] font-medium text-white/40">Chỉ còn 5 suất cuối cùng</p>
</div>
</div>
<div className="w-full h-2 bg-black/30 rounded-full overflow-hidden">
<div className="urgency-bar h-full w-[85%] rounded-full shadow-[0_0_8px_rgba(57,255,20,0.3)]"></div>
</div>
</div>
<button className="w-full mt-8 py-5 btn-luxury-white font-black text-sm rounded-2xl flex items-center justify-center gap-3 active:scale-[0.98] transition-all uppercase tracking-widest" onClick={() => router.push('/uu-dai')}>
<span className="material-symbols-outlined text-xl">confirmation_number</span>
                    Nhận mã & Mua ngay
                </button>
</div>
</section>
<section className="px-4 mt-10">
<h3 className="px-2 mb-4 text-base font-extrabold italic uppercase tracking-wider silver-text">Combo Luxury Gift</h3>
<div className="glass-card rounded-[32px] p-6 relative silver-border">
<div className="absolute -top-3 right-6 bg-[var(--charcoal-grey)] text-[var(--metallic-silver)] text-[10px] font-black px-4 py-1.5 rounded-full shadow-2xl border border-white/10 z-20 tracking-wider">
                    GIẢM 45% ĐỘC QUYỀN
                </div>
<div className="flex items-center justify-between gap-2">
<div className="flex-1">
<h4 className="text-lg font-extrabold leading-tight">Combo Bảo vệ Toàn diện</h4>
<p className="text-[11px] text-white/50 mt-1">Sạc 30W + Ốp + Kính cường lực</p>
</div>
<div className="flex flex-col items-end">
<span className="text-xl font-black silver-text">1.290k</span>
<span className="text-[10px] line-through text-white/30">2.350k</span>
</div>
</div>
<div className="flex items-center justify-between mt-6 gap-3">
<div className="flex-1 aspect-square rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
<span className="material-symbols-outlined text-2xl text-[var(--metallic-silver)] opacity-60">smartphone</span>
</div>
<div className="flex-1 aspect-square rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
<span className="material-symbols-outlined text-2xl text-[var(--metallic-silver)] opacity-60">vignette</span>
</div>
<div className="flex-1 aspect-square rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
<span className="material-symbols-outlined text-2xl text-[var(--metallic-silver)] opacity-60">bolt</span>
</div>
</div>
<button className="w-full mt-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 font-bold rounded-xl text-[10px] uppercase tracking-[0.2em] transition-all" onClick={() => console.log('Clicked: Thêm vào giỏ hàng')}>
                    Thêm vào giỏ hàng
                </button>
</div>
</section>
<section className="px-4 mt-10">
<h3 className="px-2 mb-4 text-base font-extrabold italic uppercase tracking-wider silver-text">Gợi ý khác</h3>
<div className="glass-card rounded-3xl p-4 flex gap-4 mb-4 silver-border overflow-hidden">
<div className="flex-1 flex flex-col justify-between py-1">
<div>
<div className="flex items-center gap-1 text-[var(--emerald-green)] mb-1">
<span className="material-symbols-outlined text-[14px] fill-current">check_circle</span>
<span className="text-[9px] font-bold uppercase tracking-wider">Sẵn hàng</span>
</div>
<h5 className="text-sm font-bold leading-tight">AirPods Pro (Gen 2)</h5>
<p className="text-lg font-black mt-1 silver-text">5.690.000₫</p>
</div>
<button className="bg-white/10 w-fit px-3 py-1.5 rounded-lg flex items-center gap-2 text-[9px] font-bold border border-white/10 uppercase tracking-wider" onClick={() => router.push('/uu-dai')}>
<span className="material-symbols-outlined text-xs">confirmation_number</span> Nhận mã
                    </button>
</div>
<div className="w-24 h-24 bg-white/5 rounded-2xl overflow-hidden flex items-center justify-center p-2 relative">
<div className="absolute inset-0 bg-white/5 blur-xl"></div>
<img alt="AirPods Pro" className="relative z-10 w-full h-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCH3PpeuMtlFwXLKr1X3bptyjWPF9d5YGu3x5pJtQD_Nd-qF5wIPNoPpcj21ecHDTdBCiHPvMwUVQy8Sm_Lryykz4MUxCZcren6hxLIHl2WWgxvh1PG4U45_kwi_KnsM204f7A_EXs_RXGA1-d7L28HVRR1P_Z3OgBOFk5F1IrOSXjhAbmKIQSrfU4rMOvC7mdgc4EBSOhcel9l_JMRr3pWRx5BTx8H6fVy7wK51nK7ctx_M3vL9uacej9JE8z4qmiIaM1lAzzJp7sO" />
</div>
</div>
</section>
</div>
<div className="fixed bottom-0 left-0 right-0 z-50 px-4 pt-6 pb-8 bg-gradient-to-t from-[var(--deep-red)] via-[var(--polar-red)]/90 to-transparent">
<div className="glass-card p-4 rounded-[28px] flex items-center justify-between gap-4 max-w-md mx-auto">
<div className="flex flex-col pl-2">
<span className="text-[9px] font-bold text-white/50 uppercase tracking-widest">Tạm tính</span>
<span className="text-xl font-black text-white tracking-tight">31.490.000₫</span>
</div>
<button className="flex-1 btn-luxury-white py-4 px-6 rounded-2xl flex items-center justify-center gap-2 active:scale-[0.97] transition-all whitespace-nowrap overflow-hidden" onClick={() => router.push('/dat-hang')}>
<span className="text-[var(--deep-red)] font-black text-sm uppercase tracking-wider">ĐẶT HÀNG NGAY</span>
</button>
</div>
</div>

    </>
  );
}
