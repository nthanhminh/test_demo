'use client';

import { useRouter } from 'next/navigation';

export default function TaiKhoanPage() {
  const router = useRouter();

  return (
    <>
      <style jsx global>{`

    body {
      min-height: max(884px, 100dvh);
    }
  

    @layer utilities {
      .polarized-bg {
        background: radial-gradient(circle at 50% 40%, #D71921 0%, #A3080C 100%);
        position: relative;
        min-height: 100vh;
      }
      .grain-overlay {
        position: absolute;
        inset: 0;
        opacity: 0.18;
        pointer-events: none;
        background-image: url("https://www.transparenttextures.com/patterns/carbon-fibre.png");
        mix-blend-mode: soft-light;
        z-index: 1;
      }
      .emerald-card {
        background: linear-gradient(135deg, #043927 0%, #014421 40%, #008F68 100%);
        border: 1.5px solid rgba(247, 231, 206, 0.6);
        box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4), inset 0 0 20px rgba(247, 231, 206, 0.15);
        position: relative;
        overflow: hidden;
      }
      .metallic-sweep {
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(
          90deg,
          transparent,
          rgba(255, 255, 255, 0.1),
          rgba(255, 255, 255, 0.2),
          rgba(255, 255, 255, 0.1),
          transparent
        );
        transform: skewX(-20deg);
        animation: sweep 6s infinite;
      }
      @keyframes sweep {
        0% { left: -100%; }
        20% { left: 150%; }
        100% { left: 150%; }
      }
      .gold-dust {
        position: absolute;
        inset: 0;
        background-image: url("https://www.transparenttextures.com/patterns/stardust.png");
        opacity: 0.3;
        mix-blend-mode: overlay;
        pointer-events: none;
      }
      .diamond-reflect {
        background: linear-gradient(135deg, #fff 0%, #F7E7CE 25%, #fff 50%, #F7E7CE 75%, #fff 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-size: 200% auto;
        filter: drop-shadow(0 0 10px rgba(255,255,255,0.5));
      }
      .glass-card {
        background: rgba(255, 255, 255, 0.05);
        backdrop-filter: blur(15px);
        -webkit-backdrop-filter: blur(15px);
        border: 1px solid rgba(255, 255, 255, 0.1);
      }
      .silver-glow-border {
        border: 1px solid rgba(192, 192, 192, 0.5);
        box-shadow: 0 0 15px rgba(192, 192, 192, 0.2);
      }
      .red-gold-glow-border {
        border: 1px solid rgba(215, 25, 33, 0.5);
        box-shadow: 0 0 15px rgba(247, 231, 206, 0.2);
      }
      .info-block {
        background: rgba(255, 255, 255, 0.03);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.05);
      }
      .shiny-gold-btn {
        background: linear-gradient(135deg, #F7E7CE 0%, #E7D192 50%, #C5A059 100%);
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
      }
      .nav-bg {
        background: #A3080C;
      }
    }
    .material-symbols-outlined {
      font-variation-settings: "FILL" 0, "wght" 300, "GRAD" 0, "opsz" 24;
    }
    .active-nav-icon {
      font-variation-settings: "FILL" 1, "wght" 400;
    }
  

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="relative flex min-h-screen w-full flex-col polarized-bg overflow-x-hidden pb-40">
<div className="grain-overlay"></div>
<div className="relative flex items-center p-6 justify-between z-10">
<div className="text-white flex size-10 items-center justify-start cursor-pointer" onClick={() => router.back()}><span className="material-symbols-outlined text-[24px]">arrow_back_ios</span>
</div>
<h2 className="text-white text-sm font-extrabold leading-tight tracking-[0.4em] flex-1 text-center uppercase">Tài Khoản</h2>
<div className="flex size-10 items-center justify-end cursor-pointer">
<span className="material-symbols-outlined text-white/60">settings</span>
</div>
</div>
<div className="relative px-6 py-4 z-10">
<div className="emerald-card rounded-[32px] p-8 flex flex-col items-center">
<div className="metallic-sweep"></div>
<div className="gold-dust"></div>
<div className="relative mb-6 z-10">
<div className="relative z-10 bg-center bg-no-repeat aspect-square bg-cover rounded-full h-28 w-28 border-[2.5px] border-gold-glow/50 shadow-[0_15px_35px_rgba(0,0,0,0.6)]" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuARQId-oXCRIH7DZ8I2r6XuSskO3_4MP5GuMwu9k8bjKCInJfZ9PJFxIeEbIQ_l0Or1_CmZxE7PeXK864d8nZvRWkSmlBl6NxYtwndLKshaSV-th7S4sf_pBFLi6GG2i3T1UGC8Adrn4g0uuUxT4OveA313GXIxGlbZLne9Ut9cT57sp0NgTk31fZgtrzdjha163tpOFbKGnxQXCKctskdmK3A55wYDQmGbn5B-NJOJbaB-oIVeOm5PGEqjPzZhTQH-k7It3GIEBSmQ")' }}>
</div>
<div className="absolute inset-0 bg-gold-glow blur-2xl opacity-15 scale-125"></div>
</div>
<div className="text-center z-10">
<h1 className="diamond-reflect text-2xl font-black tracking-tight uppercase mb-2">NGUYỄN ANH TUẤN</h1>
<div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-black/40 border border-gold-glow/30">
<span className="material-symbols-outlined text-[14px] text-gold-glow active-nav-icon">workspace_premium</span>
<span className="text-gold-glow text-[10px] font-bold tracking-[0.2em] uppercase">Platinum Member</span>
</div>
</div>
</div>
</div>
<div className="relative px-6 mt-4 space-y-3 z-10">
<div className="info-block rounded-info-card p-5 flex items-center justify-between">
<div className="flex flex-col gap-0.5">
<span className="text-white/40 text-[9px] uppercase font-bold tracking-widest">Họ và tên</span>
<span className="text-white font-semibold text-base">Nguyễn Anh Tuấn</span>
</div>
<span className="material-symbols-outlined text-white/20 text-lg">edit</span>
</div>
<div className="info-block rounded-info-card p-5 flex items-center justify-between">
<div className="flex flex-col gap-0.5">
<span className="text-white/40 text-[9px] uppercase font-bold tracking-widest">Số điện thoại</span>
<span className="text-white font-semibold text-base">090 ••• •888</span>
</div>
<span className="material-symbols-outlined text-white/20 text-lg">verified</span>
</div>
<div className="info-block rounded-info-card p-5 flex items-center justify-between">
<div className="flex flex-col gap-0.5">
<span className="text-white/40 text-[9px] uppercase font-bold tracking-widest">Email liên hệ</span>
<span className="text-white font-semibold text-base">anhtuan.n@luxury.com.vn</span>
</div>
<span className="material-symbols-outlined text-white/20 text-lg">chevron_right</span>
</div>
</div>
<div className="relative px-6 mt-6 space-y-4 z-10">
<button className="glass-card silver-glow-border w-full p-5 rounded-2xl flex items-center justify-between group active:scale-[0.98] transition-transform" onClick={() => router.push('/stitch-tech-iq-challenge-home')}>
<div className="flex items-center gap-4">
<div className="bg-white/10 p-2.5 rounded-xl">
<span className="material-symbols-outlined text-white active-nav-icon">bolt</span>
</div>
<div className="flex flex-col items-start">
<span className="text-white font-extrabold text-sm tracking-wide">TECH IQ CHALLENGE</span>
<span className="text-white/50 text-[10px] uppercase tracking-wider font-medium">Chơi và nhận thưởng</span>
</div>
</div>
<span className="material-symbols-outlined text-white/40">arrow_forward_ios</span>
</button>
<button className="glass-card red-gold-glow-border w-full p-5 rounded-2xl flex items-center justify-between group active:scale-[0.98] transition-transform" onClick={() => router.push('/bat-dau-sang-tao')}>
<div className="flex items-center gap-4">
<div className="bg-red-500/10 p-2.5 rounded-xl">
<span className="material-symbols-outlined text-gold-glow active-nav-icon">auto_awesome</span>
</div>
<div className="flex flex-col items-start">
<span className="text-white font-extrabold text-sm tracking-wide">TẠO VISION BOARD</span>
<span className="text-white/50 text-[10px] uppercase tracking-wider font-medium">Kiến tạo tương lai</span>
</div>
</div>
<span className="material-symbols-outlined text-white/40">arrow_forward_ios</span>
</button>
</div>
<div className="relative mt-8 px-6 flex flex-col items-center gap-8 z-10">
<button className="shiny-gold-btn w-full max-w-xs h-16 rounded-[24px] flex items-center justify-center gap-3 active:scale-95 transition-transform" onClick={() => router.push('/thong-tin-thanh-vien')}>
<span className="material-symbols-outlined text-[#5C4033] font-bold active-nav-icon">card_membership</span>
<span className="text-[#5C4033] font-black uppercase tracking-[0.25em] text-sm">Thành Viên</span>
</button>
<button className="text-white/40 text-[10px] font-bold uppercase tracking-[0.25em] hover:text-white transition-colors" onClick={() => router.push('/landing-page')}>Đăng xuất</button>
</div>
<div className="fixed bottom-0 left-0 right-0 nav-bg border-t border-white/10 px-6 pt-4 pb-10 flex justify-between items-center z-50">
<div className="flex flex-col items-center gap-1.5 opacity-40 text-white cursor-pointer w-1/4">
<span className="material-symbols-outlined text-[24px]">home</span>
<span className="text-[9px] font-bold tracking-tighter">HOME</span>
</div>
<div className="flex flex-col items-center gap-1.5 opacity-40 text-white cursor-pointer w-1/4">
<span className="material-symbols-outlined text-[24px]">confirmation_number</span>
<span className="text-[9px] font-bold tracking-tighter">ƯU ĐÃI</span>
</div>
<div className="flex flex-col items-center gap-1.5 opacity-40 text-white cursor-pointer w-1/4">
<span className="material-symbols-outlined text-[24px]">redeem</span>
<span className="text-[9px] font-bold tracking-tighter">QUÀ</span>
</div>
<div className="flex flex-col items-center gap-1.5 text-white cursor-pointer w-1/4">
<span className="material-symbols-outlined text-[24px] active-nav-icon">account_circle</span>
<span className="text-[9px] font-bold tracking-tighter">TÀI KHOẢN</span>
</div>
</div>
</div>

</>
  );
}
