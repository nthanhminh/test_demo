'use client';
import { useRouter } from 'next/navigation';

export default function SanPhamCuaToiPage() {
  const router = useRouter();
  return (
    <>
      <style jsx global>{`

    body {
      min-height: max(884px, 100dvh);
    }
  

        @layer base {
            body {
                font-family: "Manrope", sans-serif;
                background: linear-gradient(180deg, #A3080C 0%, #D71921 100%);
                min-height: 100dvh;
                position: relative;
                overflow-x: hidden;
            }
        }
        .grain-texture {
            position: fixed;
            inset: 0;
            z-index: 0;
            opacity: 0.25;
            pointer-events: none;
            background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuDLUI3h1FmvziO7a44MKHv5dte8yH3YG9hj_BfEqGdw4qWVVPz8tpL8CyKAdjT-nC2Ul1N7vokdbjzQkvKuBGRN4TFtHDkFTTNi0Y32HKqkaqu1cSFCy0Lr_UFCBmlymUIuMh5pSRplbgM0PSiq7dzonxXWgowBxxNs0eOrVztTCNzQAoQK1GFH8g-VVLNFRrXyWChf1v1EBDgipBlOpKrW9-UhapFw8EK5mZJKOVaUHVntTSqIgQRaRpDmhcy3tZ9BfW_R6dbEDaRc);
            mix-blend-mode: overlay;
        }
        .ambient-glow {
            position: fixed;
            width: 100vw;
            height: 100vh;
            background: radial-gradient(circle at 20% 30%, rgba(255, 215, 0, 0.1) 0%, transparent 50%), 
                        radial-gradient(circle at 80% 70%, rgba(255, 25, 33, 0.2) 0%, transparent 50%);
            z-index: 1;
            pointer-events: none;
        }
        .light-particles {
            position: fixed;
            inset: 0;
            z-index: 2;
            pointer-events: none;
            background-image: radial-gradient(circle at 15% 25%, rgba(255, 255, 255, 0.05) 1px, transparent 1px), 
                              radial-gradient(circle at 85% 45%, rgba(255, 255, 255, 0.04) 1.5px, transparent 1.5px), 
                              radial-gradient(circle at 45% 75%, rgba(255, 255, 255, 0.06) 1px, transparent 1px);
            background-size: 100% 100%;
        }
        .glass-card-premium {
            background: rgba(255, 255, 255, 0.08);
            backdrop-filter: blur(24px);
            -webkit-backdrop-filter: blur(24px);
            border: 1px solid rgba(255, 255, 255, 0.15);
            border-radius: 24px;
            position: relative;
            overflow: hidden;
        }
        .glass-card-premium::before {
            content: "";
            position: absolute;
            inset: 0;
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, transparent 100%);
            pointer-events: none;
        }
        .glass-highlight {
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: linear-gradient(45deg, transparent 45%, rgba(255, 255, 255, 0.15) 50%, transparent 55%);
            transform: rotate(15deg);
            pointer-events: none;
        }
        .summary-card-gold {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 215, 0, 0.25);
            box-shadow: inset 0 0 20px rgba(255, 215, 0, 0.1);
        }
        .icon-gold-gradient {
            background: linear-gradient(135deg, #FFD700 0%, #FFFACD 50%, #DAA520 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .status-badge-urgent {
            background: linear-gradient(90deg, #FF1E1E 0%, #FF6AC1 100%);
            box-shadow: 0 4px 12px rgba(255, 30, 30, 0.4);
        }
        .nav-dimmed {
            color: rgba(255, 255, 255, 0.4);
        }
        .material-symbols-outlined {
            font-variation-settings: "FILL" 0, "wght" 400, "GRAD" 0, "opsz" 24;
        }
        .fill-1 {
            font-variation-settings: "FILL" 1;
        }
    

        body {
            min-height: max(884px, 100dvh);
        }
    
      `}</style>

<title>Sản phẩm của tôi - Nav Bar Đồng Nhất</title>

<div className="grain-texture"></div>
<div className="ambient-glow"></div>
<div className="light-particles"></div>
<div className="relative z-10 flex flex-col min-h-screen">
<header className="sticky top-0 z-50 bg-[#A3080C]/40 backdrop-blur-xl border-b border-white/10">
<div className="flex items-center p-4 justify-between max-w-md mx-auto">
<div className="cursor-pointer flex size-10 items-center justify-start" onClick={() => router.back()}><span className="material-symbols-outlined text-white text-2xl cursor-pointer">arrow_back_ios_new</span>
</div>
<h2 className="text-lg font-bold tracking-tight text-white">Sản phẩm của tôi</h2>
<div className="flex size-10 items-center justify-end">
<button className="relative" onClick={() => console.log('Clicked: notifications')}>
<span className="material-symbols-outlined text-white text-2xl">notifications</span>
<span className="absolute top-0 right-0 size-2 bg-yellow-400 rounded-full border-2 border-luxury-red-start"></span>
</button>
</div>
</div>
</header>
<main className="max-w-md mx-auto w-full px-4 pt-6 pb-32 space-y-6">
<div className="grid grid-cols-2 gap-4">
<div className="summary-card-gold rounded-3xl p-5 flex flex-col gap-3 relative overflow-hidden">
<div className="glass-highlight"></div>
<p className="text-[10px] font-bold uppercase tracking-widest text-white/80">Thiết bị đang dùng</p>
<div className="flex items-center justify-between">
<p className="text-4xl font-bold leading-none text-white">4</p>
<span className="material-symbols-outlined icon-gold-gradient text-3xl fill-1">devices</span>
</div>
</div>
<div className="summary-card-gold rounded-3xl p-5 flex flex-col gap-3 relative overflow-hidden">
<div className="glass-highlight"></div>
<p className="text-[10px] font-bold uppercase tracking-widest text-white/80">Giá trị bảo vệ</p>
<div className="flex items-center justify-between">
<p className="text-4xl font-bold leading-none text-white">95%</p>
<span className="material-symbols-outlined icon-gold-gradient text-3xl fill-1">verified_user</span>
</div>
</div>
</div>
<div className="glass-card-premium p-1 flex h-12">
<button className="flex-1 bg-white/20 rounded-[20px] text-sm font-bold shadow-sm" onClick={() => console.log('Clicked: Bảo hành')}>Bảo hành</button>
<button className="flex-1 text-white/60 text-sm font-bold" onClick={() => console.log('Clicked: Bảo dưỡng')}>Bảo dưỡng</button>
</div>
<div className="flex items-center justify-between px-1">
<p className="text-white/70 text-[10px] font-bold uppercase tracking-widest">Sắp xếp theo: Sắp hết hạn</p>
<span className="material-symbols-outlined text-white/70 text-sm">filter_list</span>
</div>
<div className="space-y-4">
<div className="glass-card-premium p-5 flex items-stretch gap-4">
<div className="glass-highlight"></div>
<div className="flex-1 flex flex-col justify-between relative z-10">
<div>
<span className="status-badge-urgent text-[9px] font-black px-2.5 py-1 rounded-full text-white inline-block mb-3">CÒN 15 NGÀY</span>
<h3 className="text-xl font-bold text-white mb-1">iPhone 15 Pro Max</h3>
<p className="text-[10px] font-mono text-white/50 tracking-wider uppercase">IMEI: 358942100456789</p>
</div>
<button className="mt-4 flex items-center justify-center rounded-xl h-11 px-5 bg-white text-[#A3080C] gap-2 text-sm font-extrabold w-fit active:scale-95 transition-transform shadow-xl shadow-white/5" onClick={() => console.log('Clicked: shield_with_heart Gia hạn ngay')}>
<span className="material-symbols-outlined text-lg fill-1">shield_with_heart</span>
<span>Gia hạn ngay</span>
</button>
</div>
<div className="w-24 h-24 bg-center bg-no-repeat bg-contain flex-none drop-shadow-2xl relative z-10" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA23gm_SUbqNVCNmFaXSdy4EDTYDdIUV6ASEYIxKCqmUewZjbu1cS4lw83peIEntAWFuH8PpssLwqhBz0uaOecNbsVfknTyPRL5UjitXoaCcy0RaLOHYx4EFnOW7beeC_6ueZckbuc06I0y-jTFLRUwHBvzRazuLhKXhtSGtb6WvcDAlRn6XYsAMJMeWbBCpdGGH9cV35NhZiEC0vCQt5XN1M2-MkhyWIv8RcLSvExU_AB1e0-xRsb5NLvqu7x6oysX4dywfac0PL94")' }}></div>
</div>
<div className="glass-card-premium p-5 flex items-stretch gap-4">
<div className="glass-highlight"></div>
<div className="flex-1 flex flex-col justify-between relative z-10">
<div>
<span className="bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 text-[9px] font-black px-2.5 py-1 rounded-full inline-block mb-3">CÒN 342 NGÀY</span>
<h3 className="text-xl font-bold text-white mb-1">MacBook Pro M3</h3>
<p className="text-[10px] font-mono text-white/50 tracking-wider uppercase">S/N: GVG2H9XLL1</p>
</div>
<button className="mt-4 flex items-center justify-center rounded-xl h-11 px-5 bg-white/10 border border-white/20 text-white gap-2 text-sm font-bold w-fit active:scale-95 transition-transform" onClick={() => console.log('Clicked: description Chi tiết')}>
<span className="material-symbols-outlined text-lg">description</span>
<span>Chi tiết</span>
</button>
</div>
<div className="w-24 h-24 bg-center bg-no-repeat bg-contain flex-none drop-shadow-2xl relative z-10" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDYsTkVLePHJJnow5tetWcbW6nsHl7MyiAzE64nJcUD4nFPfr-eqdCBVCp57pfLoEV5Tv-bhhyKsuXITvyXAzYD4bIfnsWpMY1xzrTm4D3HcKigpBH90N1nvjrfG7q8Co1t9Wt0jjfCQyfUCP1VzYKzqkg-nmwIftPtvnvL7qwpP7hhnBSkBKNF1TfJrn_MHbZFC3bJztzP7PoHgEp5205lZhZiWxL7T7U9wtw6zBf3_-QojoCI67aTeWjjfGW7r4BarLsdjKQ8mLxY")' }}></div>
</div>
<div className="glass-card-premium p-5 flex items-stretch gap-4 opacity-70">
<div className="flex-1 flex flex-col justify-between relative z-10">
<div>
<span className="bg-white/10 text-white/60 border border-white/10 text-[9px] font-black px-2.5 py-1 rounded-full inline-block mb-3">HẾT HẠN</span>
<h3 className="text-xl font-bold text-white/80 mb-1">iPad Air 5</h3>
<p className="text-[10px] font-mono text-white/40 tracking-wider uppercase">IMEI: 890412233445566</p>
</div>
<button className="mt-4 flex items-center justify-center rounded-xl h-11 px-5 bg-white/5 border border-white/10 text-white/60 gap-2 text-sm font-bold w-fit" onClick={() => console.log('Clicked: history Xem lịch sử')}>
<span className="material-symbols-outlined text-lg">history</span>
<span>Xem lịch sử</span>
</button>
</div>
<div className="w-24 h-24 bg-center bg-no-repeat bg-contain flex-none opacity-30 grayscale relative z-10" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBz7Ddc8G4r5pNKPRYVmJwhdEqUEEMQb0OFMLyozN0lbQcfoWBK1EwX67ARV7NlAD5GkaqG0aFOBnE3rrfo1rmuWR19xWGIEW9cW2uz9f3B1X17jsFZ_7EEUCU-iCuBaMVPLYGCluTo4TKAs2PF9vQvsCNbIFK8cefno9WrDcVq5gOCQmPPcujEzCrPjEVjljgW6BHKLnkcd9XjGuS_eoo7WoMH3TuIC4sCzbrN5CFbmsQURECzxaroOiU-x-dyvx3d8QT2Iiisp0p0")' }}></div>
</div>
</div>
</main>
<nav className="fixed bottom-0 left-0 right-0 z-50">
<div className="max-w-md mx-auto bg-[#A3080C]/80 backdrop-blur-2xl border-t border-white/10 pb-8 pt-4 px-8 flex justify-between items-center">
<div className="flex flex-col items-center gap-1 nav-dimmed">
<span className="material-symbols-outlined text-2xl">house</span>
<span className="text-[10px] font-medium tracking-tight">Home</span>
</div>
<div className="flex flex-col items-center gap-1 nav-dimmed">
<span className="material-symbols-outlined text-2xl">confirmation_number</span>
<span className="text-[10px] font-medium tracking-tight">Ưu đãi</span>
</div>
<div className="flex flex-col items-center gap-1 nav-dimmed">
<span className="material-symbols-outlined text-2xl">redeem</span>
<span className="text-[10px] font-medium tracking-tight">Quà</span>
</div>
<div className="flex flex-col items-center gap-1 nav-dimmed">
<span className="material-symbols-outlined text-2xl">person</span>
<span className="text-[10px] font-medium tracking-tight">Tài khoản</span>
</div>
</div>
</nav>
</div>

    </>
  );
}
