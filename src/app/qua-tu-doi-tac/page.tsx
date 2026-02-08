'use client';

import { useRouter } from 'next/navigation';

export default function QuaTuDoiTacPage() {
  const router = useRouter();

  return (
    <>
      <style jsx global>{`

        :root {
            --polar-red-start: #A3080C;
            --polar-red-end: #D71921;
            --nav-bg-red: #8B0000;
            --luxury-white: #F8F8F8;
            --glass-white: rgba(255, 255, 255, 0.9);
        }
        body {
            font-family: "Inter", sans-serif;
            background: radial-gradient(circle at center, var(--polar-red-end) 0%, var(--polar-red-start) 100%);
            -webkit-tap-highlight-color: transparent;
            min-height: 100dvh;
            background-attachment: fixed;
        }
        .grainy-bg {
            background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuD5mgVGsbOYz89IyWPpD246_KsZcmmRbYkpLA9b57vLztxYnHZfbg5wYB9C0uyKorxTAusyYfn7t5mNCt-asd6bJW05EEbsCyOYxFcv_oEFgprCavnscRklS0XzhU3tNXgUwacNvnXDsVz_kj8p-WFy953la7t2GKX4kKCLngBNiu9oxQ1l19NtXih5zCJf1UNT5VHd1wWPCxZr7qXCNEHEN1P1I6XufsRyonIrQKUU84FyVCqiC-h5u5RS4bb8kmMwYTV-ASgZ0dyB);
            filter: contrast(150%) brightness(100%);
            opacity: 0.08;
            pointer-events: none;
        }
        .soft-light-bloom {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 140vw;
            height: 140vw;
            background: radial-gradient(circle, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0) 60%);
            filter: blur(80px);
            z-index: 0;
            pointer-events: none;
        }
        .glass-tab-container {
            background: rgba(255, 255, 255, 0.12);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 0.5px solid rgba(255, 255, 255, 0.15);
        }
        .tab-item {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .active-tab {
            background: rgba(255, 255, 255, 0.25);
            border: 0.5px solid rgba(255, 255, 255, 0.4);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            color: #FFFFFF !important;
        }
        .partner-card {
            background: var(--glass-white);
            backdrop-filter: blur(24px);
            -webkit-backdrop-filter: blur(24px);
            border: 1px solid rgba(255, 255, 255, 0.5);
            box-shadow: 0 15px 35px -5px rgba(0, 0, 0, 0.15);
        }
        .logo-container {
            background: white;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
        }
        .btn-white-cta {
            background: #FFFFFF;
            color: var(--polar-red-end);
            box-shadow: 0 6px 15px rgba(0, 0, 0, 0.12);
        }.master-nav {
            background: #8B0000;
            border-top: 1px solid rgba(255, 255, 255, 0.05);
        }
    

        body {
            min-height: max(884px, 100dvh);
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="fixed inset-0 grainy-bg z-0"></div>
<div className="soft-light-bloom"></div>
<div className="relative z-10 pb-40">
<header className="flex items-center justify-between px-6 pt-12 pb-6">
<button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20" onClick={() => router.back()}>
<span className="material-symbols-outlined text-white text-xl">chevron_left</span>
</button>
<h1 className="text-sm font-extrabold tracking-[0.15em] text-white uppercase">QUÀ TỪ ĐỐI TÁC</h1>
<div className="w-10"></div>
</header>
<nav className="px-4 mb-8">
<div className="flex gap-1 p-1 glass-tab-container rounded-2xl">
<button className="flex-1 py-3 text-[11px] font-semibold text-white/60 tab-item rounded-xl" onClick={() => router.push("/qua-tich-luy")}>
                Quà tích lũy
            </button>
<button className="flex-1 py-3 text-[11px] font-semibold text-white/60 tab-item rounded-xl" onClick={() => console.log('Clicked: Quà sắp hết hạn')}>
                Quà sắp hết hạn
            </button>
<button className="flex-1 py-3 text-[11px] font-bold active-tab rounded-xl" onClick={() => console.log('Clicked: Quà đối tác')}>
                Quà đối tác
            </button>
</div>
</nav>
<main className="px-5 space-y-5">
<div className="partner-card rounded-[24px] p-6 text-[#1A1A1A]">
<div className="flex gap-4 items-start mb-6">
<div className="logo-container w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 border border-gray-100/50 overflow-hidden bg-white">
<span className="material-symbols-outlined text-[#003B71] text-3xl">account_balance</span>
</div>
<div className="flex-1">
<span className="text-[9px] font-bold text-red-600 tracking-widest uppercase opacity-90 block mb-1">Quà từ đối tác</span>
<h3 className="text-base font-bold leading-snug mb-1 text-[#1A1A1A]">Hoàn tiền 500.000đ khi mở thẻ tín dụng</h3>
<p className="text-[11px] text-gray-500 font-medium">Dành cho hóa đơn từ 5 triệu đồng</p>
</div>
</div>
<div className="space-y-4">
<button className="btn-white-cta w-full py-4 rounded-xl font-extrabold text-xs tracking-widest uppercase" onClick={() => router.push("/landing-page")}>
                    DÙNG QUÀ
                </button>
<div className="text-center">
<a className="text-[11px] font-semibold text-gray-400 underline underline-offset-4 decoration-gray-200" href="#" onClick={(e) => { e.preventDefault(); console.log('Link Clicked: Xem điều kiện'); }}>Xem điều kiện</a>
</div>
</div>
</div>
<div className="partner-card rounded-[24px] p-6 text-[#1A1A1A]">
<div className="flex gap-4 items-start mb-6">
<div className="logo-container w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 border border-gray-100/50 overflow-hidden bg-white">
<span className="material-symbols-outlined text-[#0085FF] text-3xl">account_balance_wallet</span>
</div>
<div className="flex-1">
<span className="text-[9px] font-bold text-red-600 tracking-widest uppercase opacity-90 block mb-1">Quà từ đối tác</span>
<h3 className="text-base font-bold leading-snug mb-1 text-[#1A1A1A]">Voucher giảm 100.000đ qua Ví điện tử</h3>
<p className="text-[11px] text-gray-500 font-medium">Áp dụng cho mọi phụ kiện công nghệ</p>
</div>
</div>
<div className="space-y-4">
<button className="btn-white-cta w-full py-4 rounded-xl font-extrabold text-xs tracking-widest uppercase" onClick={() => router.push("/landing-page")}>
                    DÙNG QUÀ
                </button>
<div className="text-center">
<a className="text-[11px] font-semibold text-gray-400 underline underline-offset-4 decoration-gray-200" href="#" onClick={(e) => { e.preventDefault(); console.log('Link Clicked: Xem điều kiện'); }}>Xem điều kiện</a>
</div>
</div>
</div>
<div className="partner-card rounded-[24px] p-6 text-[#1A1A1A]">
<div className="flex gap-4 items-start mb-6">
<div className="logo-container w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 border border-gray-100/50 overflow-hidden bg-white">
<span className="material-symbols-outlined text-[#A50064] text-3xl">payments</span>
</div>
<div className="flex-1">
<span className="text-[9px] font-bold text-red-600 tracking-widest uppercase opacity-90 block mb-1">Quà từ đối tác</span>
<h3 className="text-base font-bold leading-snug mb-1 text-[#1A1A1A]">Ưu đãi 2% khi thanh toán trả góp</h3>
<p className="text-[11px] text-gray-500 font-medium">Áp dụng cho tất cả dòng iPhone mới</p>
</div>
</div>
<div className="space-y-4">
<button className="btn-white-cta w-full py-4 rounded-xl font-extrabold text-xs tracking-widest uppercase" onClick={() => router.push("/landing-page")}>
                    DÙNG QUÀ
                </button>
<div className="text-center">
<a className="text-[11px] font-semibold text-gray-400 underline underline-offset-4 decoration-gray-200" href="#" onClick={(e) => { e.preventDefault(); console.log('Link Clicked: Xem điều kiện'); }}>Xem điều kiện</a>
</div>
</div>
</div>
</main>
</div>
<nav className="fixed bottom-0 left-0 right-0 z-50 master-nav">
<div className="flex items-center justify-around pt-3 pb-8 px-2 max-w-md mx-auto">
<button className="flex-1 flex flex-col items-center gap-1 text-white/50" onClick={() => router.push('/landing-page')}>
<span className="material-symbols-outlined text-[24px]">home</span>
<span className="text-[10px] font-medium">Home</span>
</button>
<button className="flex-1 flex flex-col items-center gap-1 text-white/50" onClick={() => router.push('/uu-dai')}>
<span className="material-symbols-outlined text-[24px]">confirmation_number</span>
<span className="text-[10px] font-medium">Ưu đãi</span>
</button>
<button className="flex-1 flex flex-col items-center gap-1 text-white" onClick={() => router.push('/qua-tich-luy')}>
<span className="material-symbols-outlined text-[26px] fill-current">redeem</span>
<span className="text-[10px] font-bold">Quà</span>
</button>
<button className="flex-1 flex flex-col items-center gap-1 text-white/50" onClick={() => router.push('/tai-khoan')}>
<span className="material-symbols-outlined text-[24px]">account_circle</span>
<span className="text-[10px] font-medium">Tài khoản</span>
</button>
</div>
</nav>

    </>
  );
}
