'use client';

import { useRouter } from 'next/navigation';

export default function QuyenLoiLoyaltyPage() {
  const router = useRouter();

  return (
    <>
      <style jsx global>{`

        :root {
            --bg-top: #A3080C;
            --bg-bottom: #D71921;
        }
        body {
            min-height: 100dvh;
            background: linear-gradient(180deg, var(--bg-top) 0%, var(--bg-bottom) 100%);
            position: relative;
            overflow-x: hidden;
        }
        .grain-texture {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            opacity: 0.12;
            pointer-events: none;
            background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuC1xT0SHqBiOxWdf-u8xE5Hfjl1N9y4vpetqoWgV8aOaB48i56MMK2XTJdKhboBKpgpPCqHDfDQRta_EzHisOOvALrOKb8icXO3Ztvm-Jct9fwbRX8jVeBVcmEaKUUaEGAUP-7Z6n4VUrVgQtA5302DXVIEYbX2XceYmBE3uFoiYXz9MkhIBAnuesrML_RYJbYxo3-Zb3Z1BvCy10bRXL8s7D_f6Q36PnfPWLAVPbZi2b7ALIFWydvWA_qgScOL69cBgSHmlQFRD18m);
            z-index: 1;
        }
        .champagne-gold-card {
            background: linear-gradient(135deg, #FDFCF0 0%, #E6BE8A 50%, #D4AF37 100%);
            box-shadow: 0 20px 40px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.8);
            border: 1px solid #F3E5AB;
            position: relative;
        }
        .champagne-gold-card::after {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.4) 45%, rgba(255,255,255,0.6) 50%, rgba(255,255,255,0.4) 55%, transparent 60%);
            pointer-events: none;
        }
        .gold-leaf-text {
            background: linear-gradient(180deg, #BF953F 0%, #FCF6BA 20%, #B38728 50%, #FBF5B7 80%, #AA771C 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            filter: drop-shadow(0px 2px 2px rgba(0,0,0,0.1));
        }
        .risk-card-refined {
            background: linear-gradient(135deg, #6B2022 0%, #4A1214 100%);
            border: 1px solid rgba(255, 255, 255, 0.1);
            box-shadow: 0 15px 30px rgba(0,0,0,0.2);
        }
        .floating-sphere {
            position: absolute;
            border-radius: 50%;
            filter: blur(60px);
            opacity: 0.3;
            z-index: 0;
            pointer-events: none;
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="grain-texture"></div>
<div className="floating-sphere bg-white w-40 h-40 top-[-5%] -left-10"></div>
<div className="floating-sphere bg-red-300 w-64 h-64 bottom-[-10%] -right-10"></div>
<div className="relative z-10 flex min-h-screen w-full flex-col max-w-md mx-auto">
<div className="flex items-center p-6 pb-2 justify-between sticky top-0 z-50">
<div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/10 active:scale-95 transition-transform cursor-pointer" onClick={() => router.back()}><span className="material-symbols-outlined text-white text-lg">arrow_back_ios_new</span>
</div>
<h2 className="text-white text-[13px] font-extrabold tracking-[0.2em] flex-1 text-center pr-10 uppercase opacity-90">QUYỀN LỢI LOYALTY</h2>
</div>
<div className="flex flex-col gap-6 p-5 mt-2">
<div className="relative overflow-hidden flex flex-col gap-6 rounded-[2.5rem] champagne-gold-card p-8 transition-transform active:scale-[0.99]">
<div className="flex justify-between items-start relative z-10">
<div className="flex flex-col gap-1">
<div className="flex items-center gap-2">
<span className="size-1.5 rounded-full bg-amber-800/40"></span>
<p className="text-amber-900/60 text-[10px] font-black tracking-[0.2em] uppercase">BẢO DƯỠNG ĐÚNG HẠN</p>
</div>
<h3 className="text-amber-950 text-3xl font-extrabold mt-1 tracking-tight">VIP QUYỀN LỢI</h3>
</div>
<div className="bg-white/40 backdrop-blur-sm p-3.5 rounded-2xl border border-white/60 shadow-inner">
<span className="material-symbols-outlined text-amber-700 text-3xl fill-1">military_tech</span>
</div>
</div>
<div className="grid grid-cols-2 gap-4 relative z-10">
<div className="bg-white/30 backdrop-blur-md p-5 rounded-3xl border border-white/40 flex flex-col gap-1 shadow-sm">
<p className="text-amber-900/60 text-[9px] font-bold uppercase tracking-[0.15em]">LOYALTY POINTS</p>
<p className="gold-leaf-text text-4xl font-black">+500</p>
</div>
<div className="bg-white/30 backdrop-blur-md p-5 rounded-3xl border border-white/40 flex flex-col gap-1 shadow-sm">
<p className="text-amber-900/60 text-[9px] font-bold uppercase tracking-[0.15em]">ĐẶC QUYỀN</p>
<p className="text-amber-950 text-2xl font-extrabold">Priority</p>
</div>
</div>
<div className="flex items-center justify-between gap-2 relative z-10 text-[11px] font-black text-amber-900/80 bg-white/40 py-3.5 px-5 rounded-2xl border border-white/50">
<span className="flex items-center gap-2">
<span className="material-symbols-outlined text-sm font-bold">workspace_premium</span>
                        DUY TRÌ HẠNG DIAMOND
                    </span>
<span className="material-symbols-outlined text-sm font-bold">chevron_right</span>
</div>
</div>
<div className="flex items-center gap-4 py-1 px-4">
<div className="h-[0.5px] flex-1 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
<p className="text-[9px] font-black text-white/50 uppercase tracking-[0.5em]">VS</p>
<div className="h-[0.5px] flex-1 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
</div>
<div className="relative overflow-hidden flex flex-col gap-5 rounded-[2.5rem] risk-card-refined p-8">
<div className="flex justify-between items-start relative z-10">
<div className="flex flex-col gap-1">
<div className="flex items-center gap-2">
<span className="size-1.5 rounded-full bg-red-400/40"></span>
<p className="text-white/40 text-[10px] font-black tracking-[0.2em] uppercase">BẢO DƯỠNG TRỄ HẠN</p>
</div>
<h3 className="text-white text-3xl font-extrabold mt-1 tracking-tight">RỦI RO</h3>
</div>
<div className="bg-red-500/10 p-3.5 rounded-2xl border border-red-500/20">
<span className="material-symbols-outlined text-[#FF3B30] text-3xl font-bold">report</span>
</div>
</div>
<div className="grid grid-cols-2 gap-4 relative z-10">
<div className="bg-black/20 p-5 rounded-3xl border border-white/5 flex flex-col gap-1">
<p className="text-white/30 text-[9px] font-bold uppercase tracking-[0.15em]">ĐIỂM TÍCH LŨY</p>
<p className="text-white/90 text-3xl font-black">-100</p>
</div>
<div className="bg-black/20 p-5 rounded-3xl border border-white/5 flex flex-col gap-1">
<p className="text-white/30 text-[9px] font-bold uppercase tracking-[0.15em]">QUYỀN LỢI</p>
<p className="text-white/60 text-xl font-bold">Hạn chế</p>
</div>
</div>
<div className="relative z-10 p-4 rounded-2xl bg-black/10 border border-white/5">
<p className="text-[11px] text-white/50 font-medium leading-relaxed text-center">
<span className="text-red-400 font-bold">Cảnh báo:</span> Trễ hạn bảo dưỡng làm giảm uy tín thành viên và quyền lợi bảo hành.
                    </p>
</div>
</div>
</div>
<div className="mt-auto px-6 pt-6 pb-14 flex flex-col items-center gap-8">
<div className="flex flex-col gap-2 text-center">
<h2 className="text-white text-2xl font-extrabold tracking-tight">Đừng để lỡ quyền lợi!</h2>
<p className="text-white/70 text-[13px] font-medium leading-snug px-6">
                    Chỉ cần 1 phút đặt lịch để nhận trọn bộ 500 điểm thưởng và bảo vệ xế yêu của bạn.
                </p>
</div>
<div className="w-full flex flex-col items-center gap-6">
<button className="w-full bg-white text-[#D71921] py-5 rounded-[1.5rem] font-black text-lg tracking-[0.1em] shadow-[0_15px_40px_rgba(0,0,0,0.3)] active:scale-[0.97] transition-all uppercase" onClick={() => router.push("/dat-lich-bao-duong")}>
                    ĐẶT LỊCH NGAY
                </button>
<a className="text-white text-[11px] font-black tracking-[0.2em] uppercase underline underline-offset-[8px] decoration-white/30 hover:decoration-white transition-all opacity-80" href="#" onClick={(e) => { e.preventDefault(); router.push("/chinh-sach-bao-duong"); }} >
                    XEM CHÍNH SÁCH BẢO DƯỠNG
                </a>
</div>
</div>
</div>

    </>
  );
}
