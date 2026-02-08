'use client';
import { useRouter } from 'next/navigation';

export default function LichSuDiem7NgayPage() {
  const router = useRouter();
  return (
    <>
      <style jsx global>{`

        @layer utilities {
            .polarized-bg {
                background: radial-gradient(circle at 50% 20%, #D71921 0%, #A3080C 100%);
                position: relative;
                min-height: 100vh;
            }
            .sparkle-overlay {
                position: absolute;
                inset: 0;
                background-image: 
                    radial-gradient(1.5px 1.5px at 20px 30px, #fff, rgba(0,0,0,0)),
                    radial-gradient(1px 1px at 40px 70px, #fff, rgba(0,0,0,0)),
                    radial-gradient(2px 2px at 50px 160px, #fff, rgba(0,0,0,0)),
                    radial-gradient(1.5px 1.5px at 90px 40px, #fff, rgba(0,0,0,0)),
                    radial-gradient(1px 1px at 130px 80px, #fff, rgba(0,0,0,0)),
                    radial-gradient(1px 1px at 160px 120px, #fff, rgba(0,0,0,0));
                background-repeat: repeat;
                background-size: 200px 200px;
                opacity: 0.25;
                pointer-events: none;
                z-index: 1;
            }
            .grain-overlay {
                position: absolute;
                inset: 0;
                opacity: 0.15;
                pointer-events: none;
                background-image: url("https://www.transparenttextures.com/patterns/carbon-fibre.png");
                mix-blend-mode: overlay;
                z-index: 2;
            }
            .creamy-glass-card {
                background: rgba(255, 253, 240, 0.12);
                backdrop-filter: blur(25px);
                -webkit-backdrop-filter: blur(25px);
                border: 1px solid rgba(255, 253, 240, 0.2);
                box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.15);
            }
            .filter-bar-glass {
                background: rgba(0, 0, 0, 0.15);
                backdrop-filter: blur(10px);
                -webkit-backdrop-filter: blur(10px);
                border: 1px solid rgba(255, 255, 255, 0.1);
            }
            .active-gradient-btn {
                background: linear-gradient(135deg, #E0115F 0%, #FF7F50 100%);
                box-shadow: 0 4px 15px rgba(224, 17, 95, 0.4);
            }
            .nav-solid-red {
                background: #A3080C;
                border-top: 1px solid rgba(255, 255, 255, 0.1);
            }
            .text-shadow-sharp {
                text-shadow: 0 1px 2px rgba(0,0,0,0.3);
            }
            .glow-emerald {
                filter: drop-shadow(0 0 4px rgba(46, 184, 114, 0.6));
            }
            .glow-coral {
                filter: drop-shadow(0 0 4px rgba(255, 77, 77, 0.6));
            }
        }
        .material-symbols-outlined {
            font-variation-settings: "FILL" 0, "wght" 300, "GRAD" 0, "opsz" 24;
        }
        .font-variation-settings-fill {
            font-variation-settings: "FILL" 1, "wght" 400;
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="relative flex min-h-screen w-full flex-col polarized-bg overflow-x-hidden pb-32">
<div className="sparkle-overlay"></div>
<div className="grain-overlay"></div>
<div className="relative flex flex-col pt-12 pb-4 z-10">
<div className="flex items-center px-6 justify-between mb-8">
<div className="flex size-10 items-center justify-start cursor-pointer" onClick={() => router.back()}><span className="material-symbols-outlined text-white text-[24px]">arrow_back_ios</span>
</div>
<h2 className="text-white text-[15px] font-extrabold leading-tight tracking-[0.2em] flex-1 text-center uppercase">Lịch sử điểm</h2>
<div className="flex size-10 items-center justify-end cursor-pointer">
<span className="material-symbols-outlined text-white text-[24px]">filter_list</span>
</div>
</div>
<div className="px-6 mb-8">
<div className="filter-bar-glass rounded-full p-1 flex justify-between items-center text-[10px] font-bold text-white/60 uppercase tracking-widest">
<div className="flex-1 text-center py-2.5 cursor-pointer">Hôm nay</div>
<div className="flex-1 text-center py-2.5 active-gradient-btn text-white rounded-full transition-all duration-300">7 Ngày</div>
<div className="flex-1 text-center py-2.5 cursor-pointer">Tháng này</div>
</div>
</div>
<div className="px-6 flex gap-10">
<div className="pb-3 border-b-2 border-white">
<span className="text-white font-bold text-sm">Tất cả</span>
</div>
<div className="pb-3 cursor-pointer">
<span className="text-white/40 font-bold text-sm">Tích điểm</span>
</div>
<div className="pb-3 cursor-pointer">
<span className="text-white/40 font-bold text-sm">Dùng điểm</span>
</div>
</div>
<div className="w-full h-[1px] bg-white/10 -mt-[1px]"></div>
</div>
<div className="relative px-6 mt-4 space-y-4 z-10">
<div className="creamy-glass-card rounded-info-card p-5 flex items-center justify-between">
<div className="flex items-center gap-4">
<div className="size-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/10">
<span className="material-symbols-outlined text-emerald-green glow-emerald font-variation-settings-fill">military_tech</span>
</div>
<div className="flex flex-col gap-0.5">
<span className="text-white font-bold text-base text-shadow-sharp">Nâng cấp Platinum</span>
<span className="text-white/50 text-[10px] uppercase font-bold tracking-wider">Hôm nay • 10:45</span>
</div>
</div>
<div className="flex flex-col items-end gap-1">
<span className="text-emerald-green font-extrabold text-lg text-shadow-sharp">+500đ</span>
<span className="text-emerald-green bg-emerald-green/10 px-2 py-0.5 rounded-md text-[8px] font-extrabold uppercase tracking-tight border border-emerald-green/20">Hoàn thành</span>
</div>
</div>
<div className="creamy-glass-card rounded-info-card p-5 flex items-center justify-between">
<div className="flex items-center gap-4">
<div className="size-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/10">
<span className="material-symbols-outlined text-coral-red glow-coral font-variation-settings-fill">shopping_cart</span>
</div>
<div className="flex flex-col gap-0.5">
<span className="text-white font-bold text-base text-shadow-sharp">Đổi voucher ẩm thực</span>
<span className="text-white/50 text-[10px] uppercase font-bold tracking-wider">Hôm nay • 08:30</span>
</div>
</div>
<div className="flex flex-col items-end gap-1">
<span className="text-coral-red font-extrabold text-lg text-shadow-sharp">-200đ</span>
<span className="text-coral-red bg-coral-red/10 px-2 py-0.5 rounded-md text-[8px] font-extrabold uppercase tracking-tight border border-coral-red/20">Đã dùng</span>
</div>
</div>
<div className="creamy-glass-card rounded-info-card p-5 flex items-center justify-between">
<div className="flex items-center gap-4">
<div className="size-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/10">
<span className="material-symbols-outlined text-emerald-green glow-emerald font-variation-settings-fill">group_add</span>
</div>
<div className="flex flex-col gap-0.5">
<span className="text-white font-bold text-base text-shadow-sharp">Giới thiệu bạn bè</span>
<span className="text-white/50 text-[10px] uppercase font-bold tracking-wider">Hôm qua • 15:20</span>
</div>
</div>
<div className="flex flex-col items-end gap-1">
<span className="text-emerald-green font-extrabold text-lg text-shadow-sharp">+100đ</span>
<span className="text-emerald-green bg-emerald-green/10 px-2 py-0.5 rounded-md text-[8px] font-extrabold uppercase tracking-tight border border-emerald-green/20">Hoàn thành</span>
</div>
</div>
<div className="creamy-glass-card rounded-info-card p-5 flex items-center justify-between">
<div className="flex items-center gap-4">
<div className="size-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/10">
<span className="material-symbols-outlined text-coral-red glow-coral font-variation-settings-fill">error</span>
</div>
<div className="flex flex-col gap-0.5">
<span className="text-white font-bold text-base text-shadow-sharp">Điểm hết hạn</span>
<span className="text-white/50 text-[10px] uppercase font-bold tracking-wider">3 ngày trước • 00:00</span>
</div>
</div>
<div className="flex flex-col items-end gap-1">
<span className="text-coral-red font-extrabold text-lg text-shadow-sharp">-50đ</span>
<span className="text-coral-red bg-coral-red/10 px-2 py-0.5 rounded-md text-[8px] font-extrabold uppercase tracking-tight border border-coral-red/20">Hết hạn</span>
</div>
</div>
</div>
<div className="fixed bottom-0 left-0 right-0 nav-solid-red px-8 pt-4 pb-10 flex justify-between items-center z-50">
<div className="flex flex-col items-center gap-1 opacity-40 text-white cursor-pointer">
<span className="material-symbols-outlined text-[26px]">home</span>
<span className="text-[9px] font-bold uppercase tracking-widest">HOME</span>
</div>
<div className="flex flex-col items-center gap-1 opacity-40 text-white cursor-pointer">
<span className="material-symbols-outlined text-[26px]">confirmation_number</span>
<span className="text-[9px] font-bold uppercase tracking-widest">ƯU ĐÃI</span>
</div>
<div className="flex flex-col items-center gap-1 opacity-40 text-white cursor-pointer">
<span className="material-symbols-outlined text-[26px]">redeem</span>
<span className="text-[9px] font-bold uppercase tracking-widest">QUÀ</span>
</div>
<div className="flex flex-col items-center gap-1 text-white cursor-pointer">
<span className="material-symbols-outlined text-[26px] font-variation-settings-fill">account_circle</span>
<span className="text-[9px] font-bold uppercase tracking-widest">TÀI KHOẢN</span>
</div>
</div>
</div>

    </>
  );
}
