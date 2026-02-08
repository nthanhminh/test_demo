'use client';
import { useRouter } from 'next/navigation';

export default function ThanhToanThanhCongPage() {
  const router = useRouter();
  return (
    <>
      <style jsx global>{`

        :root {
            --polarize-red-start: #A3080C;
            --polarize-red-end: #D71921;
        }
        body {
            font-family: "Inter", sans-serif;
            background-color: var(--polarize-red-start);
            overflow: hidden;
        }
        .bg-polarize {
            background: radial-gradient(circle at top right, var(--polarize-red-end) 0%, var(--polarize-red-start) 100%);
        }
        .glassmorphism {
            background: rgba(255, 255, 255, 0.12);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.15);
        }
        .grainy-overlay {
            background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuBynkxJKcMjBGmmYjRKQTnD3EJKVFoVfOgYu8a9zBFCTzN8sVv3w2RcbHMpGfb-9A9UupPfqAUj0HRNpzVkrQ3BAkI5agsECitQcRbKJZTV-wIUNpVUckg_H5h3w85CYj6scDvz-sh_lEb1KbUzamgqUQdIFCBTRIUvXCTAAqHMIeWXDJcJKiu5YcUrMAqD_CMkvBitzncUnV6_hObMgVRoc7GKtOakWJlqmxmt3GQa6Renzqzdq8MZtbtohHqG94I3qWUfZ7qnuFMn");
            opacity: 0.25;
            position: absolute;
            inset: 0;
            pointer-events: none;
            mix-blend-mode: overlay;
        }
        .deep-shadow {
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.6);
        }
        .success-glow {
            filter: drop-shadow(0 0 35px rgba(255, 255, 255, 0.6)) drop-shadow(0 0 60px rgba(215, 25, 33, 0.8));
        }
        .floating-particle {
            position: absolute;
            background: white;
            border-radius: 50%;
            pointer-events: none;
            opacity: 0.6;
            filter: blur(1px);
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="relative min-h-screen flex flex-col max-w-md mx-auto bg-polarize overflow-hidden shadow-2xl">
<div className="grainy-overlay"></div>
<div className="absolute inset-0 pointer-events-none opacity-40">
<span className="material-symbols-outlined absolute top-10 left-10 text-[10px]">spark</span>
<span className="material-symbols-outlined absolute top-20 right-20 text-[14px]">flare</span>
<span className="material-symbols-outlined absolute top-1/3 left-1/4 text-[8px]">circle</span>
<span className="material-symbols-outlined absolute top-1/2 right-10 text-[12px]">auto_awesome</span>
<span className="material-symbols-outlined absolute bottom-1/4 left-1/3 text-[10px]">spark</span>
<span className="material-symbols-outlined absolute bottom-20 right-1/4 text-[14px]">flare</span>
<span className="material-symbols-outlined absolute top-1/4 right-1/3 text-[8px]">circle</span>
<span className="material-symbols-outlined absolute bottom-1/3 left-10 text-[12px]">auto_awesome</span>
<span className="material-symbols-outlined absolute top-[60%] left-[80%] text-[10px]">spark</span>
<span className="material-symbols-outlined absolute top-[15%] left-[70%] text-[14px]">flare</span>
</div>
<main className="relative z-10 flex-1 flex flex-col items-center justify-center px-8 text-center pb-20">
<div className="relative mb-10">
<div className="absolute inset-0 bg-white/30 blur-[80px] rounded-full scale-150"></div>
<div className="absolute inset-0 bg-polarize-bright/40 blur-[40px] rounded-full scale-125"></div>
<div className="w-28 h-28 rounded-full bg-white flex items-center justify-center relative z-10 success-glow">
<span className="material-symbols-outlined text-7xl text-primary font-bold" style={{ fontVariationSettings: "'FILL' 1, 'wght' 700" }}>check_circle</span>
</div>
</div>
<h1 className="text-3xl font-black tracking-tight mb-8 leading-tight drop-shadow-lg">
            THANH TOÁN<br />THÀNH CÔNG!
        </h1>
<div className="w-full glassmorphism rounded-[32px] p-7 mb-6 deep-shadow border-white/20">
<div className="space-y-5">
<div className="flex justify-between items-center border-b border-white/10 pb-4">
<span className="text-white/70 text-sm font-medium">Mã đơn hàng</span>
<span className="text-white font-bold tracking-wide">#DDV-240508-88</span>
</div>
<div className="flex justify-between items-center pt-1">
<span className="text-white/70 text-sm font-medium">Tổng thanh toán</span>
<span className="text-3xl font-black text-white">31.490.000đ</span>
</div>
</div>
</div>
<div className="w-full bg-white rounded-2xl p-4 flex items-center gap-4 border-l-4 border-emerald-luxury shadow-xl transition-transform active:scale-95">
<div className="w-12 h-12 rounded-xl bg-emerald-luxury/10 flex items-center justify-center">
<span className="material-symbols-outlined text-emerald-luxury text-3xl font-semibold">military_tech</span>
</div>
<div className="text-left">
<p className="text-[10px] font-black text-emerald-luxury uppercase tracking-[0.2em]">Loyalty Reward</p>
<p className="text-lg font-bold text-gray-900">Bạn đã nhận <span className="text-primary">+2.500</span> điểm</p>
</div>
<div className="ml-auto">
<span className="material-symbols-outlined text-gray-400">chevron_right</span>
</div>
</div>
</main>
<footer className="relative z-10 p-8 pt-0 space-y-6">
<button className="w-full bg-white text-primary h-16 rounded-2xl font-black text-lg shadow-[0_20px_40px_rgba(0,0,0,0.4)] active:scale-[0.98] transition-all" onClick={() => router.push('/landing-page')}>
            TIẾP TỤC MUA SẮM
        </button>
<div className="text-center">
<a className="text-white/90 text-sm font-semibold underline underline-offset-8 decoration-white/30 hover:text-white transition-colors" href="#" onClick={(e) => { e.preventDefault(); router.push("/chinh-sach-bao-duong"); }} >
                Xem chi tiết đơn hàng
            </a>
</div>
<div className="h-6"></div>
</footer>
</div>

    </>
  );
}
