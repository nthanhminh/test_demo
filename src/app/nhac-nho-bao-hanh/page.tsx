'use client';
import { useRouter } from 'next/navigation';

export default function NhacNhoBaoHanhPage() {
  const router = useRouter();
  return (
    <>
      <style jsx global>{`

        @layer utilities {
            .bg-vibrant-gradient {
                background: linear-gradient(135deg, #A3080C 0%, #D71921 50%, #8B0000 100%);
                position: relative;
            }
            .bg-vibrant-gradient::before {
                content: '';
                position: absolute;
                inset: 0;
                background: radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.1) 0%, transparent 40%),
                            radial-gradient(circle at 80% 70%, rgba(255, 255, 255, 0.05) 0%, transparent 40%);
                background-image: url("https://www.transparenttextures.com/patterns/p6.png");
                opacity: 0.3;
                pointer-events: none;
            }
            .glass-card {
                background: rgba(255, 255, 255, 0.08);
                backdrop-filter: blur(16px);
                -webkit-backdrop-filter: blur(16px);
                border: 1px solid rgba(255, 255, 255, 0.15);
            }
            .bling-effect {
                position: relative;
                box-shadow: 0 0 30px rgba(0, 0, 0, 0.3);
            }
            .star-dot {
                position: absolute;
                width: 2px;
                height: 2px;
                background: white;
                border-radius: 50%;
                box-shadow: 0 0 4px 1px white;
            }
            .shimmer-streak {
                position: absolute;
                width: 100%;
                height: 100%;
                top: 0;
                left: -100%;
                background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
                transform: skewX(-25deg);
                animation: shimmer 6s infinite;
            }
            @keyframes shimmer {
                0% { left: -150%; }
                30% { left: 250%; }
                100% { left: 250%; }
            }
        }
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .filled-icon {
            font-variation-settings: 'FILL' 1;
        }
    

        body {
            min-height: 100dvh;
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<nav className="sticky top-0 z-50 bg-black/10 backdrop-blur-xl border-b border-white/5">
<div className="flex items-center p-4 justify-between max-w-md mx-auto w-full">
<div className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-white/10 cursor-pointer transition-colors" onClick={() => router.back()}><span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
</div>
<h2 className="text-lg font-extrabold leading-tight tracking-tight flex-1 text-center pr-10 uppercase italic">Thông báo & Trạng thái</h2>
</div>
</nav>
<main className="flex-1 max-w-md mx-auto w-full pb-12 relative overflow-hidden">
<div className="star-dot top-20 left-10 opacity-40"></div>
<div className="star-dot top-60 right-12 opacity-30"></div>
<div className="star-dot bottom-40 left-20 opacity-40"></div>
<div className="p-4">
<div className="relative overflow-hidden flex flex-col items-stretch justify-start rounded-3xl glass-card shadow-2xl bling-effect">
<div className="shimmer-streak"></div>
<div className="w-full bg-center bg-no-repeat aspect-[16/10] bg-cover relative overflow-hidden" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBCBYnT-eVoMT5K3B8QuxKhV6puVWkMuHQfjjrenSYgNrLdoHaDWmIR3pFtb0sMzFaGrzbkKhWYHYEn38xkxE7uUPfvNNNmpdnYRo-LLkyyoJAIS9PlctkiSfkVTmI_LQCo4cnD9CPca_frCYOtPxLNvuUMTAnOFQjuJvv1_3Sy6iE1M0yZMULBxWLgfRNDo5bfvDjMKASFOGdYYCntascrOQQVoRbXOEth1bXjMMQCSWfssjUmePYTJXXif81INb3neksZdFYdswSt")' }}>
<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
<div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent opacity-40"></div>
</div>
<div className="flex w-full flex-col gap-4 p-6 relative -mt-8">
<div className="flex items-center gap-2">
<span className="bg-white/10 backdrop-blur-md text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest border border-white/20">Ưu đãi bảo hành</span>
</div>
<div>
<p className="text-white text-2xl font-black leading-tight tracking-tight drop-shadow-lg uppercase">NHẮC NHỞ BẢO HÀNH THIẾT BỊ</p>
<p className="text-white/90 text-sm mt-2 leading-relaxed font-medium">
                            Thiết bị của bạn đã đến kỳ hạn kiểm tra định kỳ. Đặt lịch ngay để nhận ưu đãi <span className="text-white font-bold underline">500.000đ</span>!
                        </p>
</div>
<button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl h-14 px-6 bg-white text-velvet-red text-lg font-black transition-transform active:scale-95 shadow-xl shadow-black/30" onClick={() => console.log('Clicked: ĐẶT LỊCH NGAY')}>
<span className="truncate uppercase tracking-widest">ĐẶT LỊCH NGAY</span>
</button>
</div>
</div>
</div>
<div className="px-6 pt-4 pb-2">
<h3 className="text-white text-xl font-black leading-tight tracking-tight flex items-center gap-2">
                Trạng thái bảo hành
                <span className="inline-block size-2.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.6)] animate-pulse"></span>
</h3>
<p className="text-white/50 text-[10px] font-bold uppercase tracking-[0.2em] mt-1">Mã đơn: #DV-992834</p>
</div>
<div className="px-4 py-2">
<div className="glass-card rounded-3xl p-6 shadow-xl relative overflow-hidden">
<div className="grid grid-cols-[48px_1fr] gap-x-2">
<div className="flex flex-col items-center">
<div className="flex size-9 items-center justify-center rounded-full bg-emerald-green text-white shadow-[0_0_15px_rgba(16,185,129,0.4)] z-10">
<span className="material-symbols-outlined text-xl filled-icon">check_circle</span>
</div>
<div className="w-[2px] bg-emerald-green/40 h-12 -mt-1"></div>
</div>
<div className="flex flex-1 flex-col pb-8">
<p className="text-white text-base font-black">Đã đặt lịch thành công</p>
<p className="text-white/60 text-xs font-bold mt-1">10:00 - 22/10/2023</p>
</div>
<div className="flex flex-col items-center">
<div className="flex size-9 items-center justify-center rounded-full bg-emerald-green text-white shadow-[0_0_15px_rgba(16,185,129,0.4)] z-10">
<span className="material-symbols-outlined text-xl filled-icon">storefront</span>
</div>
<div className="w-[2px] bg-emerald-green/40 h-12 -mt-1"></div>
</div>
<div className="flex flex-1 flex-col pb-8">
<p className="text-white text-base font-black">Cửa hàng xác nhận</p>
<p className="text-white/60 text-xs font-bold mt-1">10:30 - 22/10/2023</p>
</div>
<div className="flex flex-col items-center">
<div className="flex size-11 items-center justify-center rounded-full bg-gold text-black shadow-[0_0_20px_rgba(255,215,0,0.5)] ring-4 ring-gold/10 z-10">
<span className="material-symbols-outlined text-2xl filled-icon">handyman</span>
</div>
<div className="w-[2px] bg-white/10 h-12 -mt-1"></div>
</div>
<div className="flex flex-1 flex-col pb-8 pt-1">
<p className="text-gold text-lg font-black drop-shadow-sm italic">Đang thực hiện bảo hành</p>
<div className="flex items-center gap-2 mt-1">
<p className="text-white/90 text-xs font-bold">Bắt đầu: 14:30 - 22/10/2023</p>
<span className="inline-block size-1.5 rounded-full bg-gold animate-ping"></span>
</div>
</div>
<div className="flex flex-col items-center">
<div className="flex size-9 items-center justify-center rounded-full bg-white/5 text-white/20 border border-white/10">
<span className="material-symbols-outlined text-xl">verified</span>
</div>
</div>
<div className="flex flex-1 flex-col">
<p className="text-white/40 text-base font-bold">Hoàn thành & Bàn giao</p>
<p className="text-white/30 text-xs mt-1 font-bold italic tracking-wide">Dự kiến: 16:00 cùng ngày</p>
</div>
</div>
</div>
</div>
<div className="mt-12 mb-8 flex flex-col items-center justify-center px-4">
<a className="text-white text-xs font-black tracking-widest underline underline-offset-4 decoration-white/40 hover:decoration-white transition-all uppercase text-center w-full" href="#" onClick={(e) => { e.preventDefault(); router.push("/chinh-sach-bao-duong"); }} >
                XEM CHÍNH SÁCH BẢO HÀNH
            </a>
</div>
</main>

    </>
  );
}
