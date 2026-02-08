'use client';

import { useRouter } from 'next/navigation';

export default function ChinhSachUuDaiThanhVienPage() {
  const router = useRouter();

  return (
    <>
      <style jsx global>{`

    @layer utilities {
      .master-background {
        background: radial-gradient(circle at 50% 40%, #D71921 0%, #A3080C 100%);
        position: relative;
        min-height: 100vh;
        overflow-x: hidden;
      }
      .fine-grain {
        position: absolute;
        inset: 0;
        opacity: 0.18;
        pointer-events: none;
        background-image: url("https://www.transparenttextures.com/patterns/stardust.png");
        mix-blend-mode: soft-light;
        z-index: 1;
      }
      .light-bloom {
        position: absolute;
        top: 30%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 140%;
        height: 60%;
        background: radial-gradient(circle, rgba(255, 255, 255, 0.2) 0%, rgba(215, 25, 33, 0) 70%);
        filter: blur(60px);
        pointer-events: none;
        z-index: 2;
      }
      .frosted-glass {
        background: rgba(255, 255, 255, 0.08);
        backdrop-filter: blur(25px);
        -webkit-backdrop-filter: blur(25px);
        border: 1px solid rgba(255, 255, 255, 0.15);
        box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.4);
      }
      .tier-card {
        background: rgba(255, 255, 255, 0.02);
        border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      }
      .tier-card:last-child {
        border-bottom: none;
      }
      .glow-silver { 
        filter: drop-shadow(0 0 10px rgba(232, 232, 232, 0.6)); 
        color: #E8E8E8;
      }
      .glow-gold { 
        filter: drop-shadow(0 0 12px rgba(255, 215, 0, 0.7)); 
        color: #F7E7CE;
      }
      .glow-platinum { 
        filter: drop-shadow(0 0 10px rgba(15, 82, 186, 0.5));
        background: linear-gradient(135deg, #0F52BA 0%, #E5E4E2 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
      .glow-diamond { 
        filter: drop-shadow(0 0 15px rgba(185, 242, 255, 0.9));
        background: linear-gradient(135deg, #FFFFFF 0%, #B9F2FF 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
      .text-shadow-bold {
        text-shadow: 0 2px 4px rgba(0,0,0,0.3);
      }
      .diamond-twinkle-container {
        position: relative;
      }
      .diamond-twinkle-container::before {
        content: '';
        position: absolute;
        inset: -10px;
        background: radial-gradient(circle, rgba(185, 242, 255, 0.4) 0%, transparent 70%);
        z-index: -1;
      }
      .refraction-ray {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 140%;
        height: 2px;
        background: linear-gradient(90deg, transparent, rgba(185, 242, 255, 0.6), transparent);
      }
      .refraction-ray-v {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 2px;
        height: 140%;
        background: linear-gradient(180deg, transparent, rgba(185, 242, 255, 0.6), transparent);
      }
      .diamond-dust {
        position: absolute;
        width: 100%;
        height: 100%;
        background-image: radial-gradient(circle, white 1px, transparent 1px);
        background-size: 8px 8px;
        opacity: 0.5;
      }
      .priority-glow {
        text-shadow: 0 0 8px rgba(185, 242, 255, 0.8);
      }
    }
  

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="master-background flex flex-col min-h-screen">
<div className="fine-grain"></div>
<div className="light-bloom"></div>
<div className="relative flex items-center p-6 justify-between z-10 pt-12">
<div className="text-white flex size-10 items-center justify-start cursor-pointer active:opacity-60" onClick={() => router.back()}><span className="material-symbols-outlined text-[24px]">arrow_back_ios</span>
</div>
<h1 className="text-white text-sm font-black leading-tight tracking-[0.25em] flex-1 text-center uppercase text-shadow-bold">CHÍNH SÁCH ƯU ĐÃI THÀNH VIÊN</h1>
<div className="flex size-10 items-center justify-end"></div>
</div>
<div className="relative px-5 mt-4 z-10 flex-grow pb-32">
<div className="frosted-glass rounded-[36px] overflow-hidden">
<div className="p-6 pb-4 text-center border-b border-white/10">
<p className="text-white/70 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Đặc quyền dành cho bạn</p>
<p className="text-white text-xs leading-relaxed opacity-90 font-semibold">Khám phá các tầng ưu đãi độc quyền cao cấp.</p>
</div>
<div className="flex flex-col">
<div className="tier-card p-6 flex items-center gap-5 transition-all active:bg-white/5">
<div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
<span className="material-symbols-outlined glow-silver text-4xl">workspace_premium</span>
</div>
<div className="flex-1">
<h3 className="text-white font-black text-xl tracking-tight">Silver</h3>
<div className="flex items-center gap-2 mt-1">
<span className="w-1.5 h-1.5 rounded-full bg-silver-metallic/60"></span>
<p className="text-white/90 text-sm font-bold">Tích điểm 1% đơn hàng</p>
</div>
</div>
</div>
<div className="tier-card p-6 flex items-center gap-5 transition-all active:bg-white/5">
<div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
<span className="material-symbols-outlined glow-gold text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>military_tech</span>
</div>
<div className="flex-1">
<h3 className="text-white font-black text-xl tracking-tight">Gold</h3>
<div className="flex flex-col gap-1 mt-1">
<div className="flex items-center gap-2">
<span className="w-1.5 h-1.5 rounded-full bg-yellow-400"></span>
<p className="text-white/90 text-sm font-bold">Voucher sinh nhật rực rỡ</p>
</div>
</div>
</div>
</div>
<div className="tier-card p-6 flex items-center gap-5 transition-all active:bg-white/10 bg-white/5">
<div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
<span className="material-symbols-outlined glow-platinum text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
</div>
<div className="flex-1">
<div className="flex items-center gap-2">
<h3 className="text-white font-black text-xl tracking-tight uppercase">Platinum</h3>
<span className="bg-blue-600/40 text-blue-100 text-[9px] px-2 py-0.5 rounded-full font-black tracking-widest border border-blue-400/30">LUXURY</span>
</div>
<div className="flex flex-col gap-1 mt-1">
<div className="flex items-center gap-2">
<span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
<p className="text-white font-black text-sm">Phòng chờ VIP Sapphire</p>
</div>
<div className="flex items-center gap-2">
<span className="w-1.5 h-1.5 rounded-full bg-white/40"></span>
<p className="text-white/90 text-sm font-bold">Giảm 5% trực tiếp</p>
</div>
</div>
</div>
</div>
<div className="tier-card p-6 flex items-center gap-5 transition-all active:bg-white/5">
<div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 relative overflow-hidden">
<div className="diamond-twinkle-container flex items-center justify-center w-full h-full">
<div className="refraction-ray rotate-45"></div>
<div className="refraction-ray -rotate-45"></div>
<div className="refraction-ray-v"></div>
<div className="diamond-dust"></div>
<span className="material-symbols-outlined glow-diamond text-4xl relative z-10" style={{ fontVariationSettings: "'FILL' 1" }}>diamond</span>
</div>
</div>
<div className="flex-1">
<h3 className="text-white font-black text-xl tracking-tight">Diamond</h3>
<div className="flex flex-col gap-1 mt-1">
<div className="flex items-center gap-2">
<span className="w-2 h-2 rounded-full bg-cyan-300"></span>
<p className="text-white font-black text-sm">Đặc quyền tối thượng</p>
</div>
<div className="flex items-center gap-2">
<span className="w-1.5 h-1.5 rounded-full bg-white/40"></span>
<p className="text-white font-bold text-sm priority-glow">Hỗ trợ ưu tiên 24/7</p>
</div>
</div>
</div>
</div>
</div>
</div>
<p className="text-center mt-8 text-white/50 text-[10px] px-10 leading-relaxed font-bold uppercase tracking-[0.15em]">
      Chính sách được áp dụng trên toàn bộ hệ thống
    </p>
</div>
<div className="fixed bottom-0 left-0 right-0 p-6 pb-10 z-50 bg-gradient-to-t from-[#A3080C] via-[#A3080C]/80 to-transparent">
<button className="w-full h-16 bg-white rounded-2xl flex items-center justify-center gap-4 shadow-[0_15px_35px_rgba(0,0,0,0.5)] active:scale-[0.97] transition-all border-2 border-white/20" onClick={() => console.log('Contact Support')}>
<span className="material-symbols-outlined text-[#D71921] font-black text-2xl">headset_mic</span>
<span className="text-[#D71921] font-extrabold uppercase tracking-[0.1em] text-base">HỖ TRỢ KỸ THUẬT 24/7</span>
</button>
</div>
</div>

    </>
  );
}
