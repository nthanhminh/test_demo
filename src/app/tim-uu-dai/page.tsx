'use client';
import { useRouter } from 'next/navigation';

export default function TimUuDaiPage() {
  const router = useRouter();
  return (
    <>
      <style jsx global>{`

        :root {
            --deep-velvet-start: #A3080C;
            --deep-velvet-end: #D71921;
            --solid-deep-red: #A3080C;
            --elite-navy: #0a192f;
            --elite-teal: #0d2d2d;
            --silver-light: #E2E8F0;
            --silver-dim: #94A3B8;
            --pearl-white: #F8F9FA;
    }
        body {
            font-family: "Inter", sans-serif;
            background: radial-gradient(circle at center, #D71921 0%, #A3080C 100%);
            min-height: 100vh;
            color: white;
            overflow-x: hidden;
    }
        .grainy-overlay {
            background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuAuDXd9nK-S7n8NknXZbEQznWezRDNkZGy5QMFTH9bsQm-z-BtJ6I6dANtHAb0RNzGoPNOACb48Wva3kXD9OXpntD_JxF5wmMZO5PDdspK9f8Swoms3p8MV9LJimP0naGuVlVIxeifxOJZBYsJbX9_ZCtHVHnE3onXlvaZ4hT_mvfPVsgt-t03ceO5Pu1Y76d3kq86wuKqcELTifFRe41sPPPriPrBi3sts5BrKnCzc3z2VMHoiM1hggVu4xnVXZkFgWEOPpUhg1Un4);
            opacity: 0.08;
            mix-blend-mode: overlay;
            pointer-events: none;
    }
        .platinum-elite-card {
            background: linear-gradient(145deg, var(--elite-navy) 0%, var(--elite-teal) 100%);
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 0 25px rgba(255, 255, 255, 0.03);
            position: relative;
            overflow: hidden;
            aspect-ratio: 1.6/1;
            border: 1px solid rgba(226, 232, 240, 0.1);
    }
        .platinum-inner-glow {
            position: absolute;
            inset: 0;
            border-radius: 32px;
            box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.1);
            pointer-events: none;
    }
        .silver-text {
            color: var(--silver-light);
    }
        .silver-subtext {
            color: var(--silver-dim);
    }
        .metallic-silver {
            background: linear-gradient(135deg, #f8fafc 0%, #94a3b8 50%, #cbd5e1 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.2));
    }
        .glass-card {
            background: rgba(255, 255, 255, 0.12);
            backdrop-filter: blur(25px);
            -webkit-backdrop-filter: blur(25px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    }
        .search-glass {
            background: rgba(255, 255, 255, 0.18);
            backdrop-filter: blur(15px);
            -webkit-backdrop-filter: blur(15px);
            border: 1px solid rgba(255, 255, 255, 0.25);
    }
        .master-nav {
            background-color: var(--solid-deep-red);
            border-radius: 0;
            box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.15);
    }
        .nav-active {
            color: #FFF;
            opacity: 1;
    }
        .nav-inactive {
            color: rgba(255, 255, 255, 0.5);
    }
        .no-scrollbar::-webkit-scrollbar {
            display: none;
    }
    

        body {
            min-height: max(884px, 100dvh);
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="fixed inset-0 pointer-events-none bg-black/5 z-0"></div>
<div className="relative z-10 pb-44">
<header className="px-6 pt-14 pb-4">
<h1 className="text-3xl font-black tracking-tighter text-white mb-6 uppercase italic drop-shadow-lg">ƯU ĐÃI RIÊNG BẠN</h1>
<div className="search-glass flex items-center px-5 py-3.5 rounded-2xl mb-6">
<span className="material-symbols-outlined text-white mr-3">search</span>
<input className="bg-transparent border-none text-base text-white placeholder-white/80 focus:ring-0 w-full font-medium" placeholder="Tìm kiếm ưu đãi hấp dẫn..." type="text" />
</div>
<div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
<button className="px-6 py-2.5 rounded-full bg-white text-[var(--deep-velvet-start)] font-extrabold text-[11px] whitespace-nowrap shadow-lg uppercase" onClick={() => console.log('Clicked: TẤT CẢ')}>TẤT CẢ</button>
<button className="px-6 py-2.5 rounded-full bg-white/10 border border-white/20 text-white font-bold text-[11px] whitespace-nowrap uppercase" onClick={() => console.log('Clicked: ĐIỆN THOẠI')}>ĐIỆN THOẠI</button>
<button className="px-6 py-2.5 rounded-full bg-white/10 border border-white/20 text-white font-bold text-[11px] whitespace-nowrap uppercase" onClick={() => console.log('Clicked: PHỤ KIỆN')}>PHỤ KIỆN</button>
<button className="px-6 py-2.5 rounded-full bg-white/10 border border-white/20 text-white font-bold text-[11px] whitespace-nowrap uppercase" onClick={() => console.log('Clicked: VOUCHER')}>VOUCHER</button>
</div>
</header>
<section className="px-6 mb-10">
<div className="platinum-elite-card rounded-[32px] p-7 flex flex-col justify-between group shadow-2xl">
<div className="grainy-overlay absolute inset-0"></div>
<div className="platinum-inner-glow"></div>
<div className="flex justify-between items-start relative z-10">
<div className="flex flex-col gap-1">
<span className="text-[12px] font-medium silver-text tracking-[0.3em] uppercase opacity-90" style={{ fontFamily: "'Montserrat', sans-serif" }}>PLATINUM</span>
<div className="flex items-center gap-1.5">
<div className="w-1.5 h-1.5 rounded-full bg-[#cbd5e1] shadow-[0_0_8px_rgba(255,255,255,0.5)]"></div>
<span className="text-[10px] font-semibold silver-subtext uppercase tracking-widest">Elite Membership</span>
</div>
</div>
<div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 backdrop-blur-md">
<span className="material-symbols-outlined metallic-silver text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>diamond</span>
</div>
</div>
<div className="relative z-10">
<h2 className="text-[34px] font-extrabold silver-text leading-tight mb-0.5" style={{ fontFamily: "'Inter', sans-serif", letterSpacing: "-0.03em" }}>GIẢM 2.000.000Đ</h2>
<p className="silver-subtext text-[11px] font-medium tracking-wider uppercase">Đặc quyền nâng cấp iPhone mới nhất</p>
</div>
<div className="flex items-end justify-between relative z-10">
<div className="flex items-center gap-3">
<div className="flex -space-x-3">
<div className="w-7 h-7 rounded-full border-2 border-[#1e293b] bg-slate-400"></div>
<div className="w-7 h-7 rounded-full border-2 border-[#1e293b] bg-slate-500"></div>
<div className="w-7 h-7 rounded-full border-2 border-[#1e293b] bg-slate-600"></div>
</div>
<span className="text-[10px] font-semibold silver-subtext">Premium Club</span>
</div>
<button className="bg-white/10 hover:bg-white/20 transition-all border border-white/20 backdrop-blur-md silver-text px-6 py-2.5 rounded-xl font-bold text-[11px] uppercase tracking-widest" onClick={() => console.log('Clicked: LƯU MÃ')}>LƯU MÃ</button>
</div>
<div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
</div>
</section>
<section className="px-6 space-y-5">
<div className="glass-card rounded-[28px] p-5 flex gap-5">
<div className="w-24 h-24 bg-white/10 rounded-2xl flex-shrink-0 flex items-center justify-center p-2 relative overflow-hidden border border-white/20">
<img alt="iPhone" className="w-full h-full object-contain drop-shadow-2xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvNf7k1pFklYllpmUNcKSGUeLrDE1k-ZUEir_I_kI_uhT_d5A0a42XGeSVIAT_5N1vH2z2kwTynA-Oid5rN_Bt2Cw6V4ot6f5kRJW60FTctK4nuHDa4g25_msBl-BOTjSZQFSZafWV6gvt6rNhm_EtRGqaURl1YyLt3X7yor0tTRtJ1AC-Dcj_lj2Q301PammEqtc7jdXCRL-OekX0Hio5Q68fo0RipP_MczYppGjJfAp71zrD3WdN08pGjlHtoFD5394PPvCK8luR" />
</div>
<div className="flex-1 flex flex-col justify-between py-1">
<div>
<div className="flex justify-between items-start">
<h3 className="text-lg font-black uppercase tracking-tighter text-white">GIẢM 500K</h3>
<span className="text-[9px] font-black text-white bg-red-600 px-2 py-0.5 rounded shadow-[0_0_12px_rgba(255,255,255,0.2)] uppercase">Sắp hết hạn</span>
</div>
<p className="text-white text-[11px] font-semibold mt-0.5">Cho iPhone 15 Pro Max | 256GB</p>
</div>
<div className="mt-4">
<div className="flex justify-between text-[10px] font-bold text-white mb-1.5">
<span className="opacity-80">Đã dùng 85%</span>
<span className="opacity-80">15 suất còn lại</span>
</div>
<div className="w-full h-2 bg-black/30 rounded-full overflow-hidden">
<div className="h-full w-[85%] rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.4)]"></div>
</div>
</div>
<div className="mt-4 flex gap-2">
<button className="flex-1 bg-white text-[var(--deep-velvet-start)] font-black text-[11px] py-3 rounded-xl shadow-lg uppercase tracking-wider" onClick={() => console.log('Clicked: LƯU MÃ')}>LƯU MÃ</button>
</div>
</div>
</div>
<div className="glass-card rounded-[28px] p-5 flex gap-5">
<div className="w-24 h-24 bg-white/10 rounded-2xl flex-shrink-0 flex items-center justify-center p-2 relative overflow-hidden border border-white/20">
<img alt="AirPods" className="w-full h-full object-contain drop-shadow-2xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCH3PpeuMtlFwXLKr1X3bptyjWPF9d5YGu3x5pJtQD_Nd-qF5wIPNoPpcj21ecHDTdBCiHPvMwUVQy8Sm_Lryykz4MUxCZcren6hxLIHl2WWgxvh1PG4U45_kwi_KnsM204f7A_EXs_RXGA1-d7L28HVRR1P_Z3OgBOFk5F1IrOSXjhAbmKIQSrfU4rMOvC7mdgc4EBSOhcel9l_JMRr3pWRx5BTx8H6fVy7wK51nK7ctx_M3vL9uacej9JE8z4qmiIaM1lAzzJp7sO" />
</div>
<div className="flex-1 flex flex-col justify-between py-1">
<div>
<div className="flex justify-between items-start">
<h3 className="text-lg font-black uppercase tracking-tighter text-white">TẶNG SẠC 30W</h3>
<span className="text-[9px] font-black text-white border border-white/40 px-2 py-0.5 rounded uppercase backdrop-blur-sm">Còn 2 ngày</span>
</div>
<p className="text-white text-[11px] font-semibold mt-0.5">Khi mua AirPods Pro Gen 2</p>
</div>
<div className="mt-4">
<div className="flex justify-between text-[10px] font-bold text-white mb-1.5">
<span className="opacity-80">Đã dùng 40%</span>
<span className="opacity-80">45 suất còn lại</span>
</div>
<div className="w-full h-2 bg-black/30 rounded-full overflow-hidden">
<div className="h-full w-[40%] rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.4)]"></div>
</div>
</div>
<div className="mt-4 flex gap-2">
<button className="flex-1 bg-white text-[var(--deep-velvet-start)] font-black text-[11px] py-3 rounded-xl shadow-lg uppercase tracking-wider" onClick={() => console.log('Clicked: DÙNG NGAY')}>DÙNG NGAY</button>
</div>
</div>
</div>
</section>
</div>
<nav className="fixed bottom-0 left-0 right-0 z-[100]">
<div className="master-nav px-8 flex justify-between items-center h-[90px]">
<a className="flex flex-col items-center gap-1.5 nav-inactive" href="#" onClick={(e) => { e.preventDefault(); router.push("/landing-page"); }} >
<span className="material-symbols-outlined text-[26px]" style={{ fontVariationSettings: "'FILL' 0, 'wght' 300" }}>home</span>
<span className="text-[10px] font-bold tracking-wide">Home</span>
</a>
<a className="flex flex-col items-center gap-1.5 nav-active" href="#" onClick={(e) => { e.preventDefault(); router.push("/uu-dai"); }} >
<span className="material-symbols-outlined text-[26px]" style={{ fontVariationSettings: "'FILL' 0, 'wght' 300" }}>confirmation_number</span>
<span className="text-[10px] font-extrabold tracking-wide">Ưu đãi</span>
</a>
<a className="flex flex-col items-center gap-1.5 nav-inactive" href="#" onClick={(e) => { e.preventDefault(); router.push("/qua-tich-luy"); }} >
<span className="material-symbols-outlined text-[26px]" style={{ fontVariationSettings: "'FILL' 0, 'wght' 300" }}>featured_seasonal_and_gifts</span>
<span className="text-[10px] font-bold tracking-wide">Quà</span>
</a>
<a className="flex flex-col items-center gap-1.5 nav-inactive" href="#" onClick={(e) => { e.preventDefault(); router.push("/tai-khoan"); }} >
<span className="material-symbols-outlined text-[26px]" style={{ fontVariationSettings: "'FILL' 0, 'wght' 300" }}>account_circle</span>
<span className="text-[10px] font-bold tracking-wide">Tài khoản</span>
</a>
</div>
</nav>

    </>
  );
}
