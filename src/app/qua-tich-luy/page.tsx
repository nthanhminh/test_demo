'use client';

import { useRouter } from 'next/navigation';

export default function QuaTichLuyPage() {
  const router = useRouter();

  return (
    <>
      <style jsx global>{`

        :root {
            --polar-red-start: #A3080C;
            --polar-red-end: #D71921;
            --deep-solid-red: #8B0000;
            --glass-white: rgba(255, 255, 255, 0.12);
            --glass-border: rgba(255, 255, 255, 0.2);
            --active-tab-red: rgba(255, 255, 255, 0.2);
        }
        body {
            font-family: "Inter", sans-serif;
            background: radial-gradient(circle at center, var(--polar-red-end) 0%, var(--polar-red-start) 100%);
            -webkit-tap-highlight-color: transparent;
            min-height: 100dvh;
        }
        .grainy-bg {
            background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuD5mgVGsbOYz89IyWPpD246_KsZcmmRbYkpLA9b57vLztxYnHZfbg5wYB9C0uyKorxTAusyYfn7t5mNCt-asd6bJW05EEbsCyOYxFcv_oEFgprCavnscRklS0XzhU3tNXgUwacNvnXDsVz_kj8p-WFy953la7t2GKX4kKCLngBNiu9oxQ1l19NtXih5zCJf1UNT5VHd1wWPCxZr7qXCNEHEN1P1I6XufsRyonIrQKUU84FyVCqiC-h5u5RS4bb8kmMwYTV-ASgZ0dyB);
            filter: contrast(150%) brightness(100%);
            opacity: 0.12;
            pointer-events: none;
        }
        .soft-light-bloom {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 120vw;
            height: 120vw;
            background: radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0) 70%);
            filter: blur(60px);
            z-index: 0;
            pointer-events: none;
        }
        .glass-tab-container {
            background: rgba(0, 0, 0, 0.15);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .glass-tab-active {
            background: var(--active-tab-red);
            border: 1px solid rgba(255, 255, 255, 0.3);
        }
        .luxury-glass-card {
            background: rgba(255, 255, 255, 0.15);
            backdrop-filter: blur(25px);
            -webkit-backdrop-filter: blur(25px);
            border: 1px solid rgba(255, 255, 255, 0.25);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3), inset 0 0 15px rgba(255, 255, 255, 0.1);
        }
        .icon-circle {
            background: white;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        }
        .btn-use-gift {
            background: #FFFFFF;
            color: #D71921;
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
        }
        .master-bottom-nav {
            background-color: var(--deep-solid-red);
            border-radius: 0;box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.4);
        }
        .nav-item-active {
            color: #FFFFFF;
            filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.8));
        }
        .nav-item-inactive {
            color: rgba(255, 255, 255, 0.4);
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="fixed inset-0 grainy-bg z-0"></div>
<div className="soft-light-bloom"></div>
<div className="relative z-10 flex flex-col min-h-screen pb-32">
<header className="flex items-center justify-between px-5 pt-12 pb-6">
<button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20" onClick={() => router.back()}>
<span className="material-symbols-outlined text-white text-2xl">chevron_left</span>
</button>
<h1 className="text-base font-extrabold tracking-[0.15em] uppercase text-white text-center">QUÀ TÍCH LŨY</h1>
<button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20" onClick={() => console.log('Clicked: notifications')}>
<span className="material-symbols-outlined text-white text-2xl">notifications</span>
</button>
</header>
<nav className="px-5 mb-6">
<div className="flex p-1 gap-1 glass-tab-container rounded-2xl">
<button className="flex-1 py-3 text-[10px] font-bold uppercase tracking-wider text-white glass-tab-active rounded-xl" onClick={() => console.log('Clicked: Quà tích lũy')}>Quà tích lũy</button>
<button className="flex-1 py-3 text-[10px] font-bold uppercase tracking-wider text-white/60" onClick={() => router.push("/qua-sap-het-han")}>Quà sắp hết hạn</button>
<button className="flex-1 py-3 text-[10px] font-bold uppercase tracking-wider text-white/60" onClick={() => router.push("/qua-tu-doi-tac")}>Quà đối tác</button>
</div>
</nav>
<main className="px-5 space-y-4">
<div className="luxury-glass-card rounded-[24px] p-5 flex gap-4">
<div className="flex-shrink-0">
<div className="icon-circle w-14 h-14 rounded-full flex items-center justify-center">
<span className="material-symbols-outlined text-[#D71921] text-2xl fill-current">redeem</span>
</div>
</div>
<div className="flex-grow">
<div className="mb-3">
<span className="text-[9px] font-bold uppercase tracking-widest text-white/50">Giới thiệu bạn bè</span>
<h3 className="text-base font-extrabold leading-tight text-white mt-0.5">Voucher 500k mua iPhone 15 Series</h3>
<p className="text-[10px] text-white/60 mt-1">Hạn dùng: 31/12/2024</p>
</div>
<div className="flex flex-col items-start gap-3">
<button className="btn-use-gift w-full py-2.5 rounded-lg font-black text-[11px] tracking-widest uppercase" onClick={() => router.push("/landing-page")}>
                        DÙNG QUÀ
                    </button>
<a className="text-[10px] font-semibold text-white/70 underline w-full text-center" href="#" onClick={(e) => { e.preventDefault(); router.push("/chinh-sach-bao-duong"); }} >Xem chi tiết</a>
</div>
</div>
</div>
<div className="luxury-glass-card rounded-[24px] p-5 flex gap-4">
<div className="flex-shrink-0">
<div className="icon-circle w-14 h-14 rounded-full flex items-center justify-center">
<span className="material-symbols-outlined text-[#D71921] text-2xl">phone_iphone</span>
</div>
</div>
<div className="flex-grow">
<div className="mb-3">
<span className="text-[9px] font-bold uppercase tracking-widest text-white/50">Mua sắm trực tuyến</span>
<h3 className="text-base font-extrabold leading-tight text-white mt-0.5">Tặng Ốp lưng MagSafe cao cấp</h3>
<p className="text-[10px] text-white/60 mt-1">Hạn dùng: 15/01/2025</p>
</div>
<div className="flex flex-col items-start gap-3">
<button className="btn-use-gift w-full py-2.5 rounded-lg font-black text-[11px] tracking-widest uppercase" onClick={() => router.push("/landing-page")}>
                        DÙNG QUÀ
                    </button>
<a className="text-[10px] font-semibold text-white/70 underline w-full text-center" href="#" onClick={(e) => { e.preventDefault(); router.push("/chinh-sach-bao-duong"); }} >Xem chi tiết</a>
</div>
</div>
</div>
<div className="luxury-glass-card rounded-[24px] p-5 opacity-80">
<div className="flex gap-4 mb-4">
<div className="flex-shrink-0">
<div className="w-14 h-14 rounded-full bg-black/20 flex items-center justify-center border border-white/10">
<span className="material-symbols-outlined text-white/40 text-2xl">lock</span>
</div>
</div>
<div className="flex-grow">
<span className="text-[9px] font-bold uppercase tracking-widest text-white/40">Thu cũ đổi mới</span>
<h3 className="text-base font-extrabold leading-tight text-white/60 mt-0.5">Bảo Hành Rơi Vỡ 12 tháng</h3>
</div>
</div>
<div className="space-y-2">
<div className="flex justify-between items-end px-1">
<span className="text-[9px] font-bold text-white/40 uppercase">Tiến độ: 75%</span>
<span className="text-[9px] font-bold text-white/60">1,500/2,000 điểm</span>
</div>
<div className="w-full h-1.5 bg-black/30 rounded-full overflow-hidden">
<div className="h-full w-[75%] bg-white/40 rounded-full"></div>
</div>
<p className="text-[10px] font-medium text-white/40 text-center pt-1 italic">
                    Tích thêm <span className="text-white/60 font-bold">500 điểm</span> để mở khóa
                </p>
</div>
</div>
</main>
</div>
<nav className="fixed bottom-0 left-0 right-0 z-50 master-bottom-nav">
<div className="flex items-center justify-around pb-8 pt-4">
<button className="flex-1 flex flex-col items-center gap-1 nav-item-inactive" onClick={() => router.push('/landing-page')}>
<span className="material-symbols-outlined text-[24px]">home</span>
<span className="text-[10px] font-bold uppercase tracking-wider">Home</span>
</button>
<button className="flex-1 flex flex-col items-center gap-1 nav-item-inactive" onClick={() => router.push('/uu-dai')}>
<span className="material-symbols-outlined text-[24px]">confirmation_number</span>
<span className="text-[10px] font-bold uppercase tracking-wider">Ưu đãi</span>
</button>
<button className="flex-1 flex flex-col items-center gap-1 nav-item-active" onClick={() => router.push('/qua-tich-luy')}>
<span className="material-symbols-outlined text-[24px] fill-current">redeem</span>
<span className="text-[10px] font-bold uppercase tracking-wider">Quà</span>
</button>
<button className="flex-1 flex flex-col items-center gap-1 nav-item-inactive" onClick={() => router.push('/tai-khoan')}>
<span className="material-symbols-outlined text-[24px]">account_circle</span>
<span className="text-[10px] font-bold uppercase tracking-wider">Tài khoản</span>
</button>
</div>
</nav>

    </>
  );
}
