'use client';

import { useRouter } from 'next/navigation';

export default function QuaSapHetHanPage() {
  const router = useRouter();

  return (
    <>
      <style jsx global>{`

    body {
      min-height: max(884px, 100dvh);
    }
  

        :root {
            --polar-red-start: #A3080C;
            --polar-red-end: #D71921;
            --solid-red-nav: #800000;
            --urgency-red: #FF3B30;
            --nav-inactive: rgba(255, 255, 255, 0.45);
            --nav-active: #FFFFFF;
        }
        body {
            font-family: "Inter", sans-serif;
            background: radial-gradient(circle at top, var(--polar-red-end) 0%, var(--polar-red-start) 100%);
            -webkit-tap-highlight-color: transparent;
            min-height: 100dvh;
            background-attachment: fixed;
        }
        .grainy-bg {
            background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuD5mgVGsbOYz89IyWPpD246_KsZcmmRbYkpLA9b57vLztxYnHZfbg5wYB9C0uyKorxTAusyYfn7t5mNCt-asd6bJW05EEbsCyOYxFcv_oEFgprCavnscRklS0XzhU3tNXgUwacNvnXDsVz_kj8p-WFy953la7t2GKX4kKCLngBNiu9oxQ1l19NtXih5zCJf1UNT5VHd1wWPCxZr7qXCNEHEN1P1I6XufsRyonIrQKUU84FyVCqiC-h5u5RS4bb8kmMwYTV-ASgZ0dyB);
            filter: contrast(150%) brightness(100%);
            opacity: 0.12;
            pointer-events: none;
        }
        .soft-light-bloom {
            position: fixed;
            top: 20%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 150vw;
            height: 150vw;
            background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 60%);
            filter: blur(80px);
            z-index: 0;
            pointer-events: none;
        }
        .glass-tab-container {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .active-tab {
            background: white;
            color: var(--polar-red-start);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
        .gift-card-glass {
            background: rgba(255, 255, 255, 0.12);
            backdrop-filter: blur(25px);
            -webkit-backdrop-filter: blur(25px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
        }
        .urgency-label {
            background: var(--urgency-red);
            box-shadow: 0 0 15px rgba(255, 59, 48, 0.4);
        }
        .btn-white-action {
            background: #FFFFFF;
            color: #D71921;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
        }
        .nav-master-solid {
            background: var(--solid-red-nav);
            border-top: 1px solid rgba(255, 255, 255, 0.08);
        }
    

        body {
            min-height: max(884px, 100dvh);
        }
    
      `}</style>

<title>QUÀ SẮP HẾT HẠN - Cập nhật Icon v2</title>

<div className="fixed inset-0 grainy-bg z-0"></div>
<div className="soft-light-bloom"></div>
<div className="relative z-10 pb-36">
<header className="flex items-center px-6 pt-12 pb-6">
<button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md" onClick={() => router.back()}>
<span className="material-symbols-outlined text-white">chevron_left</span>
</button>
<h1 className="flex-1 text-center text-lg font-extrabold tracking-widest uppercase text-white mr-10">
            QUÀ SẮP HẾT HẠN
        </h1>
</header>
<nav className="px-5 mb-8">
<div className="flex gap-1 p-1 glass-tab-container rounded-2xl">
<button className="flex-1 py-2.5 text-[10px] font-bold uppercase tracking-wider text-white/70" onClick={() => router.push("/qua-tich-luy")}>Quà tích lũy</button>
<button className="flex-1 py-2.5 text-[10px] font-bold uppercase tracking-wider active-tab rounded-xl" onClick={() => console.log('Clicked: Quà sắp hết hạn')}>Quà sắp hết hạn</button>
<button className="flex-1 py-2.5 text-[10px] font-bold uppercase tracking-wider text-white/70" onClick={() => console.log('Clicked: Quà đối tác')}>Quà đối tác</button>
</div>
</nav>
<main className="px-5 space-y-5">
<div className="gift-card-glass rounded-[24px] p-5 flex flex-col gap-4">
<div className="flex gap-4">
<div className="w-20 h-20 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20 shrink-0 overflow-hidden">
<span className="material-symbols-outlined text-4xl text-white">confirmation_number</span>
</div>
<div className="flex-1">
<div className="flex items-center gap-2 mb-1.5">
<span className="urgency-label px-2 py-0.5 rounded text-[8px] font-black tracking-widest text-white uppercase">SẮP HẾT HẠN</span>
<span className="text-[10px] font-bold text-white tracking-tight">Chỉ còn 2 ngày</span>
</div>
<h3 className="text-base font-bold leading-snug text-white line-clamp-2">Voucher 2.000.000đ Mua Tai Nghe Airpods 3</h3>
</div>
</div>
<div className="flex items-center justify-between pt-2">
<a className="text-[11px] font-bold text-white/70 underline underline-offset-4 uppercase tracking-tighter" href="#" onClick={(e) => { e.preventDefault(); router.push("/chinh-sach-bao-duong"); }} >Xem chi tiết</a>
<button className="btn-white-action px-8 py-2.5 rounded-xl font-black text-[11px] tracking-widest uppercase" onClick={() => router.push("/landing-page")}>
                    DÙNG QUÀ
                </button>
</div>
</div>
<div className="gift-card-glass rounded-[24px] p-5 flex flex-col gap-4">
<div className="flex gap-4">
<div className="w-20 h-20 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20 shrink-0 overflow-hidden">
<span className="material-symbols-outlined text-4xl text-white">verified_user</span>
</div>
<div className="flex-1">
<div className="flex items-center gap-2 mb-1.5">
<span className="urgency-label px-2 py-0.5 rounded text-[8px] font-black tracking-widest text-white uppercase">SẮP HẾT HẠN</span>
<span className="text-[10px] font-bold text-white tracking-tight">Chỉ còn 5 giờ</span>
</div>
<h3 className="text-base font-bold leading-snug text-white line-clamp-2">Giảm 50% Gói Bảo Hành VIP 2 Năm Toàn Diện</h3>
</div>
</div>
<div className="flex items-center justify-between pt-2">
<a className="text-[11px] font-bold text-white/70 underline underline-offset-4 uppercase tracking-tighter" href="#" onClick={(e) => { e.preventDefault(); router.push("/chinh-sach-bao-duong"); }} >Xem chi tiết</a>
<button className="btn-white-action px-8 py-2.5 rounded-xl font-black text-[11px] tracking-widest uppercase" onClick={() => router.push("/landing-page")}>
                    DÙNG QUÀ
                </button>
</div>
</div>
<div className="gift-card-glass rounded-[24px] p-5 flex flex-col gap-4">
<div className="flex gap-4">
<div className="w-20 h-20 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20 shrink-0 overflow-hidden">
<span className="material-symbols-outlined text-4xl text-white">bolt</span>
</div>
<div className="flex-1">
<div className="flex items-center gap-2 mb-1.5">
<span className="urgency-label px-2 py-0.5 rounded text-[8px] font-black tracking-widest text-white uppercase">SẮP HẾT HẠN</span>
<span className="text-[10px] font-bold text-white tracking-tight">Chỉ còn 3 ngày</span>
</div>
<h3 className="text-base font-bold leading-snug text-white line-clamp-2">Tặng Cáp Sạc Nhanh 20W Chính Hãng</h3>
</div>
</div>
<div className="flex items-center justify-between pt-2">
<a className="text-[11px] font-bold text-white/70 underline underline-offset-4 uppercase tracking-tighter" href="#" onClick={(e) => { e.preventDefault(); router.push("/chinh-sach-bao-duong"); }} >Xem chi tiết</a>
<button className="btn-white-action px-8 py-2.5 rounded-xl font-black text-[11px] tracking-widest uppercase" onClick={() => router.push("/landing-page")}>
                    DÙNG QUÀ
                </button>
</div>
</div>
</main>
</div>
<nav className="fixed bottom-0 left-0 right-0 z-50 nav-master-solid pb-8 pt-4">
<div className="flex items-center justify-around max-w-md mx-auto px-2">
<button className="flex flex-col items-center gap-1.5 min-w-[72px] text-[var(--nav-inactive)]" onClick={() => router.push('/landing-page')}>
<span className="material-symbols-outlined text-[24px]">home</span>
<span className="text-[11px] font-medium tracking-tight">Home</span>
</button>
<button className="flex flex-col items-center gap-1.5 min-w-[72px] text-[var(--nav-inactive)]" onClick={() => router.push('/uu-dai')}>
<span className="material-symbols-outlined text-[24px]">confirmation_number</span>
<span className="text-[11px] font-medium tracking-tight">Ưu đãi</span>
</button>
<button className="flex flex-col items-center gap-1.5 min-w-[72px] text-[var(--nav-active)]" onClick={() => router.push('/qua-tich-luy')}>
<span className="material-symbols-outlined text-[26px] fill-1 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">card_giftcard</span>
<span className="text-[11px] font-bold tracking-tight text-white">Quà</span>
</button>
<button className="flex flex-col items-center gap-1.5 min-w-[72px] text-[var(--nav-inactive)]" onClick={() => router.push('/tai-khoan')}>
<span className="material-symbols-outlined text-[24px]">person</span>
<span className="text-[11px] font-medium tracking-tight">Tài khoản</span>
</button>
</div>
</nav>

</>
  );
}
