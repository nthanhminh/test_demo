'use client';
import { useRouter } from 'next/navigation';

export default function ChiTietVoucherPage() {
  const router = useRouter();
  return (
    <>
      <style jsx global>{`
:root {
    --polarize-dark: #A3080C;
    --polarize-light: #D71921;
    --luxury-white: #FFF;
    }
body {
    font-family: "Inter", sans-serif;
    -webkit-tap-highlight-color: transparent;
    background-color: var(--polarize-dark);
    }
.polarize-bg {
    background: radial-gradient(circle at 50% 40%, var(--polarize-light) 0%, var(--polarize-dark) 85%);
    position: relative;
    min-height: 100vh;
    overflow: hidden;
    }.grain-overlay {
    position: absolute;
    inset: 0;
    opacity: 0.15;
    pointer-events: none;
    background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuBF9d35EuNt3ItLTueGqSh7IgdR2rhJkcf9F01oGtwY3JgKDkCR3lL4sSNxUEmX5VRfgOSGa9b76-Fo7wXwqoypiDN7MPXHejuqlHwr91lrPRfW0iD01hmfn3s-HQ6aoWROCRVlXV3IytPYxt_TTIV0KA6sjUlpOgbbg3oyynznjyxHF71xfyEbJqmdI5wyLSZe1Uo7yNzWm2P1rhps2LR-FcYMISx1YZV7NetK-mZH9ecAKt27wjq-58HO1jjXeu-FyCrg4CS53nqe);
    z-index: 1;
    }.bling-particles {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(circle at 15% 20%, #fff 0.5px, transparent 1px), radial-gradient(circle at 85% 10%, #fff 0.5px, transparent 1px), radial-gradient(circle at 50% 50%, #fff 0.5px, transparent 1px), radial-gradient(circle at 30% 70%, #fff 0.5px, transparent 1px), radial-gradient(circle at 70% 85%, #fff 0.5px, transparent 1px), radial-gradient(circle at 10% 90%, #fff 0.5px, transparent 1px), radial-gradient(circle at 90% 40%, #fff 0.5px, transparent 1px);
    background-size: 150px 150px;
    pointer-events: none;
    z-index: 2;
    }.center-glow {
    position: absolute;
    top: 40%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    height: 60%;
    background: radial-gradient(circle at center, rgba(255, 255, 255, 0.2) 0%, transparent 70%);
    pointer-events: none;
    z-index: 1;
    filter: blur(40px);
    }
.light-streak {
    position: relative;
    overflow: hidden;
    }
.light-streak::after {
    content: "";
    position: absolute;
    top: -50%;
    left: -150%;
    width: 100%;
    height: 300%;
    background: linear-gradient(to right, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.2) 50%, rgba(255, 255, 255, 0) 100%);
    transform: rotate(25deg);
    pointer-events: none;
    }
.deep-shadow {
    box-shadow: 0 30px 60px -12px rgba(0, 0, 0, 0.5), 0 0 20px rgba(255, 255, 255, 0.05);
    }
.glass-morphism {
    background: rgba(255, 255, 255, 0.12);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    }
.text-glow {
    text-shadow: 0 0 20px rgba(255, 255, 255, 0.4);
    }
.progress-container {
    height: 6px;
    background: rgba(255, 255, 255, 0.15);
    border-radius: 99px;
    overflow: hidden;
    }
.progress-val {
    height: 100%;
    background: white;
    box-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
    }
body {
    min-height: max(884px, 100dvh);
    }

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="max-w-md mx-auto min-h-screen polarize-bg flex flex-col">
<div className="grain-overlay"></div>
<div className="bling-particles"></div>
<div className="center-glow"></div>
<header className="relative z-20 flex items-center justify-between px-6 py-4 pt-12">
<button className="w-10 h-10 flex items-center justify-center rounded-full glass-morphism" onClick={() => router.back()}>
<span className="material-symbols-outlined text-white text-[20px]">chevron_left</span>
</button>
<h1 className="text-sm font-extrabold text-white tracking-[0.2em] uppercase">Chi tiết Voucher</h1>
<button className="w-10 h-10 flex items-center justify-center rounded-full glass-morphism" onClick={() => console.log('Clicked: share')}>
<span className="material-symbols-outlined text-white text-[20px]">share</span>
</button>
</header>
<main className="flex-1 px-6 pb-32 relative z-10">
<div className="relative mt-4 mb-10">
<div className="light-streak deep-shadow rounded-[32px] overflow-hidden bg-gradient-to-br from-white/20 to-white/5 border border-white/20 aspect-[16/10]">
<img alt="iPhone 15 Pro Max Silver" className="absolute inset-0 w-full h-full object-cover mix-blend-lighten opacity-95" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtHDkaVfepSqs9mer76eBFrb7QppTUnnzmllzycZR81ASYXgwZuD5kOTGHe5rLXfZ2zGn9mg5-GH3Q9eGu2_G8adLlGwkaZm983gTdOc1IFwSY4iXaE_4DNCHgRUcvA6lxzsh9LLqpqOC-F4ricXLYlT4WyDDi0qLXJ7eUkL-Q93mnqhnCNraeK3Jo_wYWY2Y--z8tdBeaT6an8oMMzFWJSNe9hdg0cB2YZuCBnGCZMoXdA0htACzsyeQcnjnQdWj-9vEh2Px8p0-l" />
<div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
<div className="absolute bottom-6 left-6 right-6">
<div className="px-3 py-1 bg-white text-[var(--polarize-dark)] text-[10px] font-black uppercase tracking-[0.2em] rounded-full inline-block mb-3">
                        Polarize Luxury
                    </div>
<h2 className="text-2xl font-extrabold text-white leading-tight drop-shadow-lg">GIẢM 500.000đ KHI<br />MUA IPHONE 15 SERIES</h2>
</div>
</div>
</div>
<div className="text-center mb-10">
<p className="text-white/80 font-bold uppercase tracking-[0.4em] mb-2 text-[10px]">Giá trị ưu đãi</p>
<h3 className="text-6xl font-black text-white text-glow tracking-tighter">500.000đ</h3>
</div>
<div className="glass-morphism rounded-[28px] p-6 mb-8 light-streak">
<div className="flex items-center justify-between mb-8">
<div>
<p className="text-white/70 text-[10px] font-black uppercase tracking-widest mb-2">Mã ưu đãi của bạn</p>
<p className="text-3xl font-mono font-black tracking-widest text-white">DDV500K</p>
</div>
<button className="bg-white text-[var(--polarize-dark)] px-5 py-4 rounded-2xl flex items-center gap-2 shadow-xl active:scale-95 transition-transform" onClick={() => alert('Đã sao chép mã!')}>
<span className="text-xs font-black uppercase">Sao chép</span>
<span className="material-symbols-outlined text-sm font-bold">content_copy</span>
</button>
</div>
<div className="space-y-4">
<div className="flex justify-between items-end">
<p className="text-white/80 text-[10px] font-black uppercase tracking-widest">Số lượng có hạn</p>
<p className="text-white text-[11px] font-bold">Còn lại 15%</p>
</div>
<div className="progress-container">
<div className="progress-val" style={{ width: "85%" }}></div>
</div>
</div>
</div>
<div className="space-y-6 px-2">
<h4 className="text-xs font-black text-white uppercase tracking-[0.3em] flex items-center gap-3">
<span className="w-8 h-[1px] bg-white/30"></span>
                Hướng dẫn sử dụng
            </h4>
<div className="space-y-5">
<div className="flex gap-4 items-start">
<div className="w-7 h-7 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shrink-0 text-[11px] font-black text-white">01</div>
<p className="text-[14px] text-white/90 font-medium leading-relaxed">Sao chép mã voucher hoặc mang mã này đến hệ thống cửa hàng của chúng tôi.</p>
</div>
<div className="flex gap-4 items-start">
<div className="w-7 h-7 rounded-full bg-white/10 border border-white/20 flex items-center justify-center shrink-0 text-[11px] font-black text-white">02</div>
<p className="text-[14px] text-white/90 font-medium leading-relaxed">Chọn sản phẩm iPhone 15 series và áp dụng mã tại bước thanh toán.</p>
</div>
</div>
</div>
</main>
<div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto z-30">
<div className="bg-[var(--polarize-dark)]/40 backdrop-blur-3xl px-6 pt-6 pb-10 border-t border-white/10">
<button className="w-full bg-white hover:bg-gray-100 transition-all py-5 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.3)] flex items-center justify-center gap-3 active:scale-[0.98]" onClick={() => router.push('/dat-hang')}>
<span className="text-[var(--polarize-dark)] text-base font-black uppercase tracking-[0.2em]">Dùng ngay</span>
<span className="material-symbols-outlined text-[var(--polarize-dark)] font-bold">arrow_forward</span>
</button>
<div className="flex justify-around items-center mt-8">
<div className="flex flex-col items-center gap-1.5">
<span className="material-symbols-outlined text-white text-[24px]">home</span>
<span className="text-[9px] font-black uppercase tracking-tighter text-white">Trang chủ</span>
</div>
<div className="flex flex-col items-center gap-1.5 opacity-40">
<span className="material-symbols-outlined text-white text-[24px]">confirmation_number</span>
<span className="text-[9px] font-black uppercase tracking-tighter text-white">Ưu đãi</span>
</div>
<div className="flex flex-col items-center gap-1.5 opacity-40">
<span className="material-symbols-outlined text-white text-[24px]">notifications</span>
<span className="text-[9px] font-black uppercase tracking-tighter text-white">Thông báo</span>
</div>
<div className="flex flex-col items-center gap-1.5 opacity-40">
<span className="material-symbols-outlined text-white text-[24px]">person</span>
<span className="text-[9px] font-black uppercase tracking-tighter text-white">Cá nhân</span>
</div>
</div>
</div>
</div>
</div>

    </>
  );
}
