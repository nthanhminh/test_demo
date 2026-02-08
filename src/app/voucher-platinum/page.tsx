'use client';
import { useRouter } from 'next/navigation';

export default function VoucherPlatinumPage() {
  const router = useRouter();
  return (
    <>
      <style jsx global>{`
:root {
    --polarize-gradient: linear-gradient(165deg, #A3080C 0%, #D71921 100%);
    }
body {
    background: #A3080C;
    margin: 0;
    padding: 0;
    overflow-x: hidden;
    }
.polarize-bg {
    background: var(--polarize-gradient);
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: -2;
    }.magic-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: -1;
    pointer-events: none;
    overflow: hidden;
    }
.light-streaks {
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: repeating-linear-gradient(45deg, transparent, transparent 150px, rgba(255, 255, 255, 0.03) 150px, rgba(255, 255, 255, 0.03) 151px, transparent 151px, transparent 300px);
    transform: rotate(-15deg);
    }
.sparkles {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: radial-gradient(1px 1px at 10% 10%, white, transparent), radial-gradient(1px 1px at 20% 50%, white, transparent), radial-gradient(2px 2px at 40% 80%, white, transparent), radial-gradient(1px 1px at 60% 20%, white, transparent), radial-gradient(2px 2px at 80% 40%, white, transparent), radial-gradient(1px 1px at 90% 90%, white, transparent);
    background-size: 200px 200px;
    opacity: 0.15;
    }
.grain-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuB7588kjBya5hYjhTzIqRHZph2BaYYVohyBu0HyLTA4CB530_PwkZw6FSg5NQ9xLLbyLhKHWebTZiEFPg2vLntd4s806WKaVp9gSA0aGcVXGnkRdW8DPfj8yD9dfWZfuzbEuteMOky84cADjPHscwtzBtf3ENfIiwJ6KYzrMIr1J3qwSCD02Vl4VWLZFx72AW-vd9nJYBUz0ih8VAuh0N_QF0n-nfdNOL6d5---7iCzzs5IHIuL6XnEdOP7aMJqSnsMA9AVHv8P8-cN);
    opacity: 0.04;
    pointer-events: none;
    z-index: -1;
    }
.glass-panel {
    background: rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.12);
    }
.platinum-card {
    background: linear-gradient(135deg, #D71921 0%, #FF2E63 50%, #FF8C00 100%);
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.6), 0 0 15px rgba(255, 215, 0, 0.2);
    position: relative;
    }
.platinum-card-glow {
    border: 1.5px solid #FFD700;
    }
.deep-shadow {
    filter: drop-shadow(0 20px 30px rgba(0, 0, 0, 0.5));
    }

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="polarize-bg"></div>
<div className="magic-overlay">
<div className="light-streaks"></div>
<div className="sparkles"></div>
</div>
<div className="grain-overlay"></div>
<header className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 glass-panel border-b-0">
<button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors" onClick={() => router.back()}>
<span className="material-symbols-outlined text-white">chevron_left</span>
</button>
<h1 className="text-lg font-extrabold tracking-tight text-white uppercase">Voucher Platinum</h1>
<button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors" onClick={() => console.log('Clicked: share')}>
<span className="material-symbols-outlined text-white">share</span>
</button>
</header>
<main className="px-5 pt-6 pb-32 space-y-8">
<div className="flex justify-center">
<div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md">
<span className="material-symbols-outlined text-white text-[18px] fill-current">workspace_premium</span>
<span className="text-[11px] font-black uppercase tracking-[0.15em] text-white">Thành viên Platinum</span>
</div>
</div>
<div className="deep-shadow">
<div className="platinum-card platinum-card-glow rounded-[24px] overflow-hidden relative">
<div className="p-7 pb-8 space-y-1">
<div className="flex justify-between items-start">
<p className="text-[10px] font-black uppercase tracking-[0.25em] text-white/90">Platinum Exclusive</p>
<div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-lg flex items-center justify-center border border-white/30">
<span className="material-symbols-outlined text-white text-lg">contactless</span>
</div>
</div>
<h2 className="text-3xl font-[900] text-white py-3 tracking-tight">Giảm 2.000.000đ</h2>
<p className="text-[13px] font-bold text-white/95 leading-snug">Áp dụng cho toàn bộ dòng Apple iPhone mới nhất</p>
</div>
<div className="relative flex items-center px-0">
<div className="w-5 h-5 rounded-full bg-[#A3080C] -ml-2.5 absolute left-0 shadow-inner"></div>
<div className="flex-grow border-t-2 border-dashed border-white/30 mx-4"></div>
<div className="w-5 h-5 rounded-full bg-[#D71921] -mr-2.5 absolute right-0 shadow-inner"></div>
</div>
<div className="p-7 space-y-5 bg-black/10">
<div className="flex items-center justify-between">
<div>
<p className="text-[10px] font-black uppercase tracking-widest text-white/80 mb-1.5">Mã Voucher</p>
<p className="text-2xl font-black tracking-tighter text-white">PLATINUM2024</p>
</div>
<button className="flex items-center gap-2 px-5 py-2.5 bg-white/20 hover:bg-white/30 rounded-xl transition-all border border-white/20 backdrop-blur-md active:scale-95" onClick={() => alert('Đã sao chép mã!')}>
<span className="material-symbols-outlined text-sm font-bold">content_copy</span>
<span className="text-xs font-black uppercase">Sao chép</span>
</button>
</div>
<div className="flex items-center gap-2 text-white font-semibold">
<span className="material-symbols-outlined text-[16px]">event_busy</span>
<span className="text-xs italic">Hết hạn: 31/12/2024</span>
</div>
</div>
</div>
</div>
<div className="space-y-4">
<h3 className="text-lg font-black flex items-center gap-3 text-white uppercase tracking-wide">
<span className="w-1.5 h-6 bg-white rounded-full"></span>
                Chi tiết ưu đãi
            </h3>
<div className="glass-panel rounded-[24px] p-6 space-y-6">
<p className="text-sm leading-relaxed text-white font-medium opacity-95">
                    Đặc quyền thượng lưu dành riêng cho khách hàng Platinum. Tận hưởng ưu đãi trực tiếp khi nâng cấp các siêu phẩm công nghệ cùng dịch vụ chăm sóc khách hàng chuẩn 5 sao.
                </p>
<div className="grid gap-5">
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center flex-shrink-0 border border-white/10">
<span className="material-symbols-outlined text-white">smartphone</span>
</div>
<div className="space-y-0.5">
<p className="text-sm font-extrabold text-white">Sản phẩm áp dụng</p>
<p className="text-xs text-white/80 font-medium">iPhone 15 Series & New Generations</p>
</div>
</div>
<div className="flex items-center gap-4">
<div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center flex-shrink-0 border border-white/10">
<span className="material-symbols-outlined text-white">verified_user</span>
</div>
<div className="space-y-0.5">
<p className="text-sm font-extrabold text-white">Điều kiện sử dụng</p>
<p className="text-xs text-white/80 font-medium">Áp dụng một lần cho mỗi mã thành viên.</p>
</div>
</div>
</div>
</div>
</div>
<div className="space-y-5">
<h3 className="text-lg font-black flex items-center gap-3 text-white uppercase tracking-wide">
<span className="w-1.5 h-6 bg-white rounded-full"></span>
                Hướng dẫn sử dụng
            </h3>
<div className="space-y-5 px-1">
<div className="flex gap-5 group">
<div className="relative flex flex-col items-center">
<div className="w-8 h-8 rounded-full bg-white flex items-center justify-center z-10 text-[#D71921] text-xs font-black shadow-lg">1</div>
<div className="w-0.5 flex-grow bg-white/20 mt-2"></div>
</div>
<p className="text-sm text-white font-bold py-1.5">Sao chép mã voucher từ ứng dụng hoặc chụp màn hình.</p>
</div>
<div className="flex gap-5 group">
<div className="relative flex flex-col items-center">
<div className="w-8 h-8 rounded-full bg-white flex items-center justify-center z-10 text-[#D71921] text-xs font-black shadow-lg">2</div>
<div className="w-0.5 flex-grow bg-white/20 mt-2"></div>
</div>
<p className="text-sm text-white font-bold py-1.5">Chọn sản phẩm công nghệ yêu thích tại hệ thống cửa hàng.</p>
</div>
<div className="flex gap-5 group">
<div className="relative flex flex-col items-center">
<div className="w-8 h-8 rounded-full bg-white flex items-center justify-center z-10 text-[#D71921] text-xs font-black shadow-lg">3</div>
</div>
<p className="text-sm text-white font-bold py-1.5">Cung cấp mã cho nhân viên để được chiết khấu trực tiếp.</p>
</div>
</div>
</div>
</main>
<div className="fixed bottom-0 left-0 right-0 z-50 p-5 pt-4 glass-panel border-t border-white/10 rounded-t-[32px]">
<button className="w-full py-4.5 bg-white text-primary font-black rounded-2xl shadow-2xl flex items-center justify-center gap-3 active:scale-[0.98] transition-all text-sm tracking-wider h-14" onClick={() => router.push('/dat-hang')}>
            DÙNG NGAY
            <span className="material-symbols-outlined font-black">arrow_forward</span>
</button>
<nav className="flex justify-between items-center mt-6 px-4">
<button className="flex flex-col items-center gap-1 opacity-50 transition-opacity" onClick={() => router.push('/landing-page')}>
<span className="material-symbols-outlined text-[24px]">home</span>
<span className="text-[10px] font-bold uppercase tracking-tighter">Trang chủ</span>
</button>
<button className="flex flex-col items-center gap-1 text-white" onClick={() => router.push('/uu-dai')}>
<span className="material-symbols-outlined text-[24px] fill-current">local_offer</span>
<span className="text-[10px] font-black uppercase tracking-tighter">Ưu đãi</span>
</button>
<button className="flex flex-col items-center gap-1 opacity-50" onClick={() => router.push('/qua-tich-luy')}>
<span className="material-symbols-outlined text-[24px]">redeem</span>
<span className="text-[10px] font-bold uppercase tracking-tighter">Quà</span>
</button>
<button className="flex flex-col items-center gap-1 opacity-50" onClick={() => router.push('/tai-khoan')}>
<span className="material-symbols-outlined text-[24px]">account_circle</span>
<span className="text-[10px] font-bold uppercase tracking-tighter">Tài khoản</span>
</button>
</nav>
</div>

    </>
  );
}
