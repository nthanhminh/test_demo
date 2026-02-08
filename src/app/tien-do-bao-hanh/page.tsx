'use client';

import { useRouter } from 'next/navigation';

export default function TienDoBaoHanhPage() {
  const router = useRouter();

  return (
    <>
      <style jsx global>{`

        @layer utilities {
            .glass-morphism {
                @apply bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)];
            }
            .gold-glow-shadow {
                box-shadow: 0 0 15px theme('colors.gold-glow');
            }
            .emerald-glow-shadow {
                box-shadow: 0 0 15px rgba(80, 200, 120, 0.4);
            }
            .bling-streak {
                position: absolute;
                width: 200%;
                height: 1px;
                background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
                transform: rotate(-45deg);
                pointer-events: none;
            }
            .sparkle-dot {
                position: absolute;
                width: 2px;
                height: 2px;
                background: white;
                border-radius: 50%;
                opacity: 0.6;
                box-shadow: 0 0 4px 1px white;
            }
        }
        body {
            min-height: 100dvh;
            background-color: #A3080C;
        }
        .step-line::before {
            content: '';
            position: absolute;
            left: 23px;
            top: 48px;
            bottom: -16px;
            width: 2px;
            background: rgba(255, 255, 255, 0.2);
        }
        .step-line-active::before {
            background: linear-gradient(to bottom, #FFD700, rgba(255,255,255,0.2));
        }
        .step-line-completed::before {
            background: #50C878;
        }
        .step-last::before {
            display: none;
        }
        .glossy-card::after {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: linear-gradient(45deg, transparent, rgba(255,255,255,0.1), transparent);
            transform: rotate(30deg);
            pointer-events: none;
        }
        .py-4\.5 {
            padding-top: 1.125rem;
            padding-bottom: 1.125rem;
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="relative flex min-h-screen w-full flex-col max-w-md mx-auto overflow-hidden bg-velvet-gradient shadow-2xl">
<div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40">
<div className="sparkle-dot top-[10%] left-[20%]"></div>
<div className="sparkle-dot top-[25%] left-[80%]"></div>
<div className="sparkle-dot top-[45%] left-[40%]"></div>
<div className="sparkle-dot top-[65%] left-[70%]"></div>
<div className="sparkle-dot top-[85%] left-[15%]"></div>
<div className="bling-streak top-[-10%] left-[-50%]"></div>
<div className="bling-streak top-[40%] left-[-50%]"></div>
</div>
<div className="flex items-center p-4 pb-2 justify-between sticky top-0 z-50 bg-primary-dark/40 backdrop-blur-xl border-b border-white/10">
<div className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-white/10 transition-colors cursor-pointer" onClick={() => router.back()}><span className="material-symbols-outlined text-white">arrow_back_ios_new</span>
</div>
<h2 className="text-white text-lg font-extrabold tracking-tight flex-1 text-center pr-10 uppercase">Tiến Độ Bảo Hành</h2>
</div>
<div className="px-4 py-4 relative z-10">
<div className="relative overflow-hidden flex flex-col gap-2 rounded-2xl glass-morphism p-5 gold-glow-shadow">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-gold fill-1">stars</span>
<p className="text-gold text-xs font-black tracking-[0.2em]">ƯU ĐÃI LOYALTY</p>
</div>
<div>
<p className="text-white text-lg font-bold">Bạn đã nhận <span className="text-gold font-black">+200 điểm thưởng</span>!</p>
<p className="text-white/70 text-xs mt-1">Chúc mừng! Điểm thưởng đã được cập nhật vào hạng thành viên của bạn.</p>
</div>
<div className="absolute -right-4 -top-4 w-24 h-24 bg-gold/20 rounded-full blur-3xl"></div>
</div>
</div>
<div className="px-4 mb-6 relative z-10">
<div className="glossy-card relative overflow-hidden glass-morphism rounded-2xl p-5 border-white/30">
<div className="flex justify-between items-start relative z-10">
<div>
<p className="text-white/60 text-[10px] uppercase font-black tracking-widest mb-1">Mã hồ sơ bảo hành</p>
<p className="text-white font-mono text-xl font-black drop-shadow-md">BH-DDV-20240905</p>
</div>
<div className="bg-gold text-primary-dark text-[10px] px-3 py-1.5 rounded-full font-black shadow-lg shadow-gold/20 flex items-center gap-1">
<span className="material-symbols-outlined text-[12px] fill-1">smartphone</span>
                        IPHONE 15 PRO MAX
                    </div>
</div>
<div className="h-px bg-white/20 w-full my-4"></div>
<div className="flex justify-between relative z-10">
<div>
<p className="text-white/50 text-[10px] uppercase font-bold tracking-wider">Ngày tiếp nhận</p>
<p className="text-white text-sm font-extrabold">05/09/2024</p>
</div>
<div className="text-right">
<p className="text-white/50 text-[10px] uppercase font-bold tracking-wider">Dự kiến trả máy</p>
<p className="text-gold text-sm font-black drop-shadow-sm">08/09/2024</p>
</div>
</div>
</div>
</div>
<div className="px-8 flex-1 relative z-10">
<div className="flex flex-col gap-10">
<div className="relative flex gap-5 step-line step-line-completed">
<div className="z-10 flex size-12 shrink-0 items-center justify-center rounded-full glass-morphism emerald-glow-shadow border-emerald-green/50">
<span className="material-symbols-outlined text-emerald-green font-bold">check_circle</span>
</div>
<div className="flex flex-col pt-1">
<h3 className="text-white text-base font-extrabold">Đã tiếp nhận yêu cầu</h3>
<p className="text-white/60 text-xs mt-1 leading-snug">Yêu cầu bảo hành đã được phê duyệt trên hệ thống Loyalty.</p>
<p className="text-emerald-green text-[10px] font-black mt-1.5 tracking-wider uppercase">08:30 - 05/09/2024</p>
</div>
</div>
<div className="relative flex gap-5 step-line step-line-completed">
<div className="z-10 flex size-12 shrink-0 items-center justify-center rounded-full glass-morphism emerald-glow-shadow border-emerald-green/50">
<span className="material-symbols-outlined text-emerald-green font-bold">store</span>
</div>
<div className="flex flex-col pt-1">
<h3 className="text-white text-base font-extrabold">Đã nhận máy tại quầy</h3>
<p className="text-white/60 text-xs mt-1 leading-snug">Máy hiện đang được bảo quản tại trung tâm kỹ thuật Quận 1.</p>
<p className="text-emerald-green text-[10px] font-black mt-1.5 tracking-wider uppercase">10:15 - 05/09/2024</p>
</div>
</div>
<div className="relative flex gap-5 step-line step-line-active">
<div className="z-20 flex size-12 shrink-0 items-center justify-center rounded-full bg-gold shadow-[0_0_25px_rgba(255,215,0,0.6)] outline outline-4 outline-gold/20">
<span className="material-symbols-outlined text-primary-dark font-bold">settings</span>
</div>
<div className="flex flex-col pt-1">
<h3 className="text-gold text-lg font-black drop-shadow-sm">Đang xử lý / Sửa chữa</h3>
<p className="text-white text-xs mt-1 font-semibold leading-relaxed">Kỹ thuật viên cao cấp đang thay màn hình chính hãng Apple.</p>
<div className="mt-2 flex items-center gap-2">
<span className="flex h-2 w-2 rounded-full bg-gold"></span>
<p className="text-gold text-[10px] font-black uppercase tracking-[0.15em]">TIẾN TRÌNH ƯU TIÊN</p>
</div>
</div>
</div>
<div className="relative flex gap-5 step-last">
<div className="z-10 flex size-12 shrink-0 items-center justify-center rounded-full glass-morphism opacity-40">
<span className="material-symbols-outlined text-white/40">task_alt</span>
</div>
<div className="flex flex-col pt-1 opacity-50">
<h3 className="text-white/80 text-base font-bold">Hoàn thành</h3>
<p className="text-white/60 text-xs mt-1">Hệ thống sẽ gửi SMS ngay khi máy sẵn sàng.</p>
</div>
</div>
</div>
</div>
<div className="px-4 mt-10 mb-2 relative z-10">
<div className="glass-morphism border-gold/30 rounded-2xl p-4 flex gap-3 items-start bg-gold/5">
<span className="material-symbols-outlined text-gold">warning</span>
<div className="flex flex-col gap-1">
<p className="text-gold text-[11px] font-black uppercase tracking-wider">Quyền lợi Member</p>
<p className="text-white/90 text-xs leading-relaxed font-medium">
                        Quá hạn bảo hành <span className="text-gold font-bold underline decoration-gold/50 underline-offset-2">làm mất ưu đãi 10%</span> cho đơn hàng MacBook/iPhone tiếp theo.
                    </p>
</div>
</div>
</div>
<div className="px-4 pb-8 pt-4 relative z-20 flex flex-col gap-4">
<button className="w-full bg-white text-primary-dark font-black py-4.5 rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.2)] transition-all active:scale-[0.96] flex items-center justify-center gap-3 border-2 border-transparent hover:border-gold/30" onClick={() => console.log('Contact Support')}>
<span className="material-symbols-outlined fill-1">headset_mic</span>
<span className="text-base">HỖ TRỢ KỸ THUẬT 24/7</span>
</button>
<a className="w-full text-center py-3 text-white text-xs font-extrabold uppercase tracking-widest underline decoration-white/40 underline-offset-8 active:opacity-60 transition-opacity" href="#" onClick={(e) => { e.preventDefault(); router.push("/chinh-sach-bao-duong"); }} >
                XEM CHÍNH SÁCH BẢO HÀNH
            </a>
</div>
</div>

    </>
  );
}
