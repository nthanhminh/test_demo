'use client';

import { useRouter } from 'next/navigation';

export default function ThongTinThanhVienPage() {
  const router = useRouter();

  return (
    <>
      <style jsx global>{`

    body {
      min-height: max(884px, 100dvh);
    }
  

    @layer utilities {
      .master-background {
        background: radial-gradient(circle at 50% 30%, #D71921 0%, #A3080C 100%);
        position: relative;
        min-height: 100vh;
        overflow: hidden;
      }
      .fine-grain {
        position: absolute;
        inset: 0;
        opacity: 0.12;
        pointer-events: none;
        background-image: url("https://www.transparenttextures.com/patterns/stardust.png");
        mix-blend-mode: overlay;
        z-index: 1;
      }
      .luxury-spark {
        position: absolute;
        background: white;
        border-radius: 50%;
        filter: blur(1px);
        box-shadow: 0 0 8px 1px rgba(255, 255, 255, 0.8);
        pointer-events: none;
        z-index: 2;
      }
      .light-streak {
        position: absolute;
        width: 150px;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
        transform: rotate(-45deg);
        pointer-events: none;
        z-index: 2;
      }
      .platinum-card-luxury {
        background: linear-gradient(135deg, #0F2027 0%, #203A43 50%, #2C5364 100%);
        border: 1px solid rgba(247, 231, 206, 0.3);
        position: relative;
        overflow: hidden;box-shadow: 
          0 30px 60px -15px rgba(0, 0, 0, 0.8),
          0 0 40px -10px rgba(163, 8, 12, 0.5);
      }
      .platinum-card-luxury::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 120%;
        height: 120%;
        transform: translate(-50%, -50%);
        background: radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 60%);
        pointer-events: none;
        z-index: 5;
      }
      .metallic-sweep::after {
        content: "";
        position: absolute;
        top: -50%;
        left: -100%;
        width: 60%;
        height: 200%;
        background: linear-gradient(
          to right,
          transparent,
          rgba(255, 255, 255, 0.05) 10%,
          rgba(255, 255, 255, 0.2) 50%,
          rgba(255, 255, 255, 0.05) 90%,
          transparent
        );
        transform: rotate(25deg);
        pointer-events: none;
      }
      .glass-progress {
        background: rgba(0, 0, 0, 0.4);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.1);
      }
      .smoked-glass {
        background: rgba(15, 15, 15, 0.45);
        backdrop-filter: blur(15px);
        border: 1px solid rgba(255, 255, 255, 0.08);
      }
      .shiny-gold-action {
        background: linear-gradient(135deg, #F7E7CE 0%, #E7D192 50%, #C5A059 100%);
        box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3), inset 0 1px 1px rgba(255, 255, 255, 0.8);
        border: 1px solid #F7E7CE;
      }
      .history-btn-glass {
        background: rgba(255, 255, 255, 0.08);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.15);
      }
    }
  

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

      <div className="relative flex min-h-screen w-full flex-col master-background overflow-x-hidden pb-32">
        <div className="fine-grain"></div>
        <div className="luxury-spark" style={{ top: "10%", left: "15%", width: "3px", height: "3px", opacity: "0.8" }}></div>
        <div className="luxury-spark" style={{ top: "40%", left: "80%", width: "2px", height: "2px", opacity: "0.6" }}></div>
        <div className="luxury-spark" style={{ top: "65%", left: "10%", width: "4px", height: "4px", opacity: "0.7" }}></div>
        <div className="luxury-spark" style={{ top: "25%", left: "90%", width: "2px", height: "2px", opacity: "0.5" }}></div>
        <div className="luxury-spark" style={{ top: "85%", left: "75%", width: "3px", height: "3px", opacity: "0.6" }}></div>
        <div className="light-streak" style={{ top: "20%", left: "-20%", opacity: "0.2" }}></div>
        <div className="light-streak" style={{ top: "70%", right: "-10%", opacity: "0.15" }}></div>
        <div className="relative flex items-center p-6 justify-between z-10">
          <div className="text-white flex size-10 items-center justify-start cursor-pointer" onClick={() => router.back()}><span className="material-symbols-outlined text-[24px]">arrow_back_ios</span>
          </div>
          <h2 className="text-white text-[11px] font-extrabold leading-tight tracking-[0.4em] flex-1 text-center uppercase">THÀNH VIÊN</h2>
          <div className="flex size-10 items-center justify-end cursor-pointer">
            <span className="material-symbols-outlined text-white/60">notifications</span>
          </div>
        </div>
        <div className="relative px-6 py-2 z-10">
          <div className="relative group">
            <div className="platinum-card-luxury metallic-sweep rounded-[32px] p-8 flex flex-col min-h-[230px] justify-between relative z-10">
              <div className="flex justify-between items-start relative z-10">
                <div>
                  <p className="text-[10px] text-white/50 uppercase tracking-widest font-bold mb-1">Hạng thành viên</p>
                  <h3 className="text-[#F7E7CE] text-2xl font-extrabold tracking-tight uppercase">PLATINUM</h3>
                </div>
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
                  <span className="material-symbols-outlined text-[#F7E7CE] text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>diamond</span>
                </div>
              </div>
              <div className="relative z-10">
                <h1 className="text-white text-xl font-bold tracking-wide mb-6 uppercase">NGUYỄN ANH TUẤN</h1>
                <div className="flex justify-between items-end border-t border-white/10 pt-5">
                  <div className="flex flex-col">
                    <span className="text-[9px] text-white/40 uppercase tracking-widest font-bold">Tổng chi tiêu</span>
                    <span className="text-white font-semibold text-lg">12.500.000đ</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[9px] text-white/40 uppercase tracking-widest font-bold">Điểm hiện có</span>
                    <span className="text-[#F7E7CE] font-extrabold text-2xl">1.250 <span className="text-[10px] opacity-60 font-medium">pts</span></span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 blur-3xl rounded-full"></div>
            </div>
          </div>
        </div>
        <div className="relative px-8 mt-10 z-10">
          <div className="flex justify-between items-center mb-3">
            <span className="text-white/70 text-[10px] font-bold uppercase tracking-widest">Tiến trình thăng hạng</span>
            <span className="text-emerald-glow text-[10px] font-black">80%</span>
          </div>
          <div className="glass-progress w-full h-2.5 rounded-full overflow-hidden p-[1px]">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-glow via-[#34D399] to-white w-[80%] shadow-[0_0_20px_rgba(16,185,129,0.5)]"></div>
          </div>
          <p className="text-center mt-6 text-white/60 text-[11px] font-medium tracking-wide">
            Còn thiếu <span className="text-white font-bold">2.500.000đ</span> để lên hạng <span className="text-[#F7E7CE] font-bold">Diamond</span>
          </p>
        </div>
        <div className="relative mt-10 px-6 z-10">
          <button className="shiny-gold-action w-full h-16 rounded-[24px] flex items-center justify-center gap-4 active:scale-[0.97] transition-all" onClick={() => router.push('/qr-tich-diem')}>
            <span className="material-symbols-outlined text-velvet-red-start font-bold text-2xl">qr_code_2</span>
            <span className="text-velvet-red-start font-extrabold uppercase tracking-[0.25em] text-sm">QR Tích Điểm</span>
          </button>
        </div>
        <div className="relative mt-8 px-6 flex gap-3 z-10">
          <button className="smoked-glass flex-1 py-4 px-2 rounded-2xl flex flex-col items-center justify-center gap-1.5 transition-all active:bg-white/10" onClick={() => router.push('/chinh-sach-bao-mat')}>
            <span className="material-symbols-outlined text-white/50 text-xl">verified_user</span>
            <span className="text-white/80 text-[9px] font-bold uppercase tracking-wider text-center">Chính sách bảo mật</span>
          </button>
          <button className="smoked-glass flex-1 py-4 px-2 rounded-2xl flex flex-col items-center justify-center gap-1.5 transition-all active:bg-white/10" onClick={() => router.push('/chinh-sach-uu-dai-thanh-vien')}>
            <span className="material-symbols-outlined text-white/50 text-xl">gavel</span>
            <span className="text-white font-bold text-[9px] uppercase tracking-wider text-center">Chính sách ưu đãi thành viên</span>
          </button>
        </div>
        <div className="mt-auto mb-10 px-10 flex justify-center z-10">
          <button className="history-btn-glass px-6 py-2.5 rounded-full flex items-center gap-2 active:scale-95 transition-transform" onClick={() => router.push('/lich-su-diem-hom-nay')}>
            <span className="material-symbols-outlined text-white/70 text-sm">history</span>
            <span className="text-white text-[10px] font-bold uppercase tracking-[0.15em] border-b border-white/30 pb-0.5">Xem lịch sử điểm</span>
          </button>
        </div>
        <div className="fixed bottom-0 left-0 right-0 bg-[#A3080C] px-8 pt-4 pb-8 flex justify-between items-center z-50">
          <div className="flex flex-col items-center gap-1 opacity-40 text-white cursor-pointer">
            <span className="material-symbols-outlined text-[24px]">home</span>
            <span className="text-[9px] font-bold uppercase tracking-tight">Home</span>
          </div>
          <div className="flex flex-col items-center gap-1 opacity-40 text-white cursor-pointer">
            <span className="material-symbols-outlined text-[24px]">confirmation_number</span>
            <span className="text-[9px] font-bold uppercase tracking-tight">Ưu đãi</span>
          </div>
          <div className="flex flex-col items-center gap-1 opacity-40 text-white cursor-pointer">
            <span className="material-symbols-outlined text-[24px]">redeem</span>
            <span className="text-[9px] font-bold uppercase tracking-tight">Quà</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-white cursor-pointer relative">
            <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>account_circle</span>
            <span className="text-[9px] font-bold uppercase tracking-tight">Tài khoản</span>
            <div className="absolute -bottom-2 w-1 h-1 bg-white rounded-full"></div>
          </div>
        </div>
      </div>

      </>
  );
}
