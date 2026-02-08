'use client';
import { useRouter } from 'next/navigation';

export default function QrTichDiemPage() {
  const router = useRouter();
  return (
    <>
      <style jsx global>{`

    @layer utilities {
      .polarized-bg-standard {
        background: linear-gradient(180deg, #A3080C 0%, #D71921 100%);
        position: relative;
        min-height: 100vh;
        overflow: hidden;
      }
      .soft-central-glow {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 120%;
        height: 80%;
        background: radial-gradient(circle, rgba(255, 60, 60, 0.25) 0%, transparent 70%);
        pointer-events: none;
        z-index: 1;
      }
      .fine-grain {
        position: absolute;
        inset: 0;
        opacity: 0.25;
        pointer-events: none;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
        mix-blend-mode: overlay;
        z-index: 2;
      }
      .light-particles {
        position: absolute;
        inset: 0;
        background-image: 
          radial-gradient(1px 1px at 10% 20%, rgba(255, 255, 255, 0.4) 0%, transparent 100%),
          radial-gradient(1.5px 1.5px at 85% 15%, rgba(255, 255, 255, 0.3) 0%, transparent 100%),
          radial-gradient(1px 1px at 40% 70%, rgba(255, 255, 255, 0.4) 0%, transparent 100%),
          radial-gradient(2px 2px at 25% 45%, rgba(255, 255, 255, 0.2) 0%, transparent 100%),
          radial-gradient(1.5px 1.5px at 70% 85%, rgba(255, 255, 255, 0.3) 0%, transparent 100%);
        pointer-events: none;
        z-index: 2;
      }
      .smoked-glass-card {
        background: rgba(15, 15, 15, 0.55);
        backdrop-filter: blur(30px) saturate(160%);
        -webkit-backdrop-filter: blur(30px) saturate(160%);
        border: 1px solid rgba(255, 255, 255, 0.15);
        box-shadow: 0 40px 100px -20px rgba(0, 0, 0, 0.8);
      }
      .champagne-gold-shimmer {
        background: linear-gradient(135deg, #F7E7CE 0%, #E7D192 45%, #C5A059 100%);
        position: relative;
        overflow: hidden;
        border: 1px solid rgba(255, 255, 255, 0.3);
      }
      .champagne-gold-shimmer::after {
        content: "";
        position: absolute;
        top: -50%;
        left: -50%;
        width: 200%;
        height: 200%;
        background: linear-gradient(
          to right,
          transparent,
          rgba(255, 255, 255, 0.4) 50%,
          transparent
        );
        transform: rotate(45deg);
        animation: shimmer 4s infinite ease-in-out;
      }
      @keyframes shimmer {
        0% { transform: translateX(-150%) rotate(45deg); }
        30%, 100% { transform: translateX(150%) rotate(45deg); }
      }
      .glow-champagne-premium {
        box-shadow: 0 0 30px rgba(231, 209, 146, 0.45), inset 0 0 10px rgba(255, 255, 255, 0.3);
      }
      .timer-status-glow {
        text-shadow: 0 0 15px rgba(255, 112, 67, 0.8);
        color: #FF7043;
      }
      .qr-frame {
        background: #FFFFFF;
        padding: 14px;
        border-radius: 24px;
        box-shadow: 0 0 45px rgba(255, 255, 255, 0.15);
      }
    }
  

    body {
      min-height: max(884px, 100dvh);
    }
  

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="relative flex min-h-screen w-full flex-col polarized-bg-standard">
<div className="fine-grain"></div>
<div className="soft-central-glow"></div>
<div className="light-particles"></div>
<div className="relative flex items-center p-6 justify-between z-10">
<div className="text-white flex size-10 items-center justify-start cursor-pointer active:opacity-50 transition-opacity">
<span className="material-symbols-outlined text-[32px]">close</span>
</div>
<h2 className="text-white text-base font-extrabold leading-tight tracking-[0.5em] flex-1 text-center uppercase drop-shadow-2xl">QR Tích Điểm</h2>
<div className="size-10"></div>
</div>
<div className="flex-1 flex flex-col items-center justify-center px-8 z-10">
<div className="smoked-glass-card w-full max-w-[340px] rounded-[48px] p-10 flex flex-col items-center mb-10 transition-transform duration-500 hover:scale-[1.02]">
<div className="w-full aspect-square qr-frame mb-8">
<img alt="QR Code" className="w-full h-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGfTjz62VLwk3kHMRJAghQtN1yA3-_to5TcacrM21QG4M2m89bREHBetuf8chtRrOWzuaSm2yr8cZ1Hg4DkG78BlXQUdu5FBG6Ml8zAzCaJJeyWIax5bXpao7aiIg1gERmapHVhZTBBYyBRBFYRUYYlLXmbukBCMFRKbwuAslV0dky4Vxz5Gu7Wd3TIA1H82aAVVq80hWfojqF9tT_rT4C4LPCJECKbA3Y3XY2AurKdI2GmdaddYu_va1Z5eatFxprHWEDGnBaEeZT" />
</div>
<div className="text-center">
<h1 className="text-white text-2xl font-extrabold tracking-tight uppercase mb-2">NGUYỄN ANH TUẤN</h1>
<p className="text-white/80 text-xs font-bold tracking-[0.25em] uppercase">ID: DDV-99887766</p>
</div>
</div>
<div className="flex flex-col items-center gap-4">
<div className="flex items-center gap-3 px-8 py-3.5 bg-black/50 rounded-full border border-white/20 backdrop-blur-2xl">
<span className="material-symbols-outlined text-[#FF7043] text-[20px] timer-status-glow">timer</span>
<span className="text-[#FF7043] font-extrabold text-base tracking-wider timer-status-glow">Mã hết hạn sau 59s</span>
</div>
<p className="text-white/70 text-[11px] text-center mt-2 px-10 leading-relaxed font-semibold">Vui lòng đưa mã này cho nhân viên tại quầy để tích điểm hoặc thanh toán.</p>
</div>
</div>
<div className="relative px-8 pb-14 pt-4 flex flex-col gap-5 z-10">
<button className="champagne-gold-shimmer glow-champagne-premium w-full h-16 rounded-[24px] flex items-center justify-center gap-3 active:scale-[0.97] transition-all group" onClick={() => console.log('Clicked: refresh Làm mới mã')}>
<span className="material-symbols-outlined font-black text-neutral-900 group-hover:rotate-180 transition-transform duration-700">refresh</span>
<span className="text-neutral-900 font-extrabold uppercase tracking-[0.25em] text-sm">Làm mới mã</span>
</button>
<button className="w-full h-12 flex items-center justify-center text-white/50 font-bold uppercase tracking-[0.2em] text-[13px] active:text-white transition-colors" onClick={() => console.log('Clicked: Đóng')}>
      Đóng
    </button>
</div>
</div>

    </>
  );
}
