'use client';
import { useRouter } from 'next/navigation';

export default function LichBaoDuongTheoKmPage() {
  const router = useRouter();
  return (
    <>
      <style jsx global>{`

        @layer base {
            body {
                @apply font-display; background-color: #A3080C;
            }
        }
        .polarize-bg {
            background: linear-gradient(to bottom, #A3080C, #D71921);
            position: relative;
        }
        .polarize-bg::before {
            content: "";
            position: absolute;
            inset: 0;
            opacity: 0.15;
            pointer-events: none;
            background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuBdaEPjNwdKUA654i5BZsPX-vx_PwmqlS9yZqfGqQypPrq9V40oW2WFR2Ea2fqhEklBaL5ZVFP45NYGBmeSD63uddAhu5FF4wYOrzYJaaQVXXG4dhjZEecyM3aTuzQ3DdCQjxp1M8KJhOZMVqSPE2qgGUESu3GP7IJ443-kbrky9BhwL1gqACSsAnCF1xIwfmHCG_SRpgdsPLJ3bSMhGio0WeXGYb6WEJi33AaAoN7xfMrhJtYuhYVsCanDkNKT1FfBnnzUY_q2P3xG);
        }
        .glass-card {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.2);
        }
        .metallic-gold {
            background: linear-gradient(135deg, #BF953F, #FCF6BA, #B38728, #FBF5B7, #AA771C);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .gold-border-gradient {
            border: 1px solid;
            border-image: linear-gradient(135deg, #D4AF37, #F4D03F, #B8860B) 1;
        }
    

        body {
            min-height: max(884px, 100dvh);
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="polarize-bg relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto shadow-2xl">
<div className="flex items-center p-4 pb-2 justify-between sticky top-0 z-50">
<div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md cursor-pointer" onClick={() => router.back()}><span className="material-symbols-outlined text-[20px]">arrow_back_ios_new</span>
</div>
<h2 className="text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">LỊCH BẢO DƯỠNG</h2>
</div>
<div className="flex px-4 py-3">
<div className="flex h-12 flex-1 items-center justify-center rounded-xl bg-black/30 p-1.5 backdrop-blur-md border border-white/10">
<label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 has-[:checked]:bg-white/20 has-[:checked]:text-white text-white/50 text-sm font-semibold transition-all">
<span className="truncate">Theo KM</span>
<input defaultChecked className="hidden" name="maintenance-tab" type="radio" value="Theo KM" />
</label>
<label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 has-[:checked]:bg-white/20 has-[:checked]:text-white text-white/50 text-sm font-semibold transition-all">
<span className="truncate">Theo Thời Gian</span>
<input className="hidden" name="maintenance-tab" type="radio" value="Theo Thời Gian" />
</label>
</div>
</div>
<div className="flex flex-col gap-8 p-8 mx-4 mt-2 rounded-3xl bg-black/20 border border-white/10 shadow-2xl relative overflow-hidden">
<div className="absolute -top-24 -right-24 w-48 h-48 bg-gold/10 rounded-full blur-3xl"></div>
<div className="flex flex-col items-center gap-2 relative z-10">
<div className="relative flex items-center justify-center w-52 h-52">
<svg className="w-full h-full transform -rotate-90">
<circle className="text-white/20" cx="104" cy="104" fill="transparent" r="90" stroke="currentColor" stroke-width="6"></circle>
<circle className="text-[#D4AF37]" cx="104" cy="104" fill="transparent" r="90" stroke="currentColor" stroke-dasharray="565.48" stroke-dashoffset="169.6" stroke-linecap="round" stroke-width="10" style={{ filter: "drop-shadow(0 0 4px rgba(212, 175, 55, 0.4))" }}></circle>
</svg>
<div className="absolute inset-0 flex flex-col items-center justify-center text-center">
<p className="text-4xl font-black text-white tracking-tighter">3,500</p>
<p className="text-[10px] font-bold metallic-gold uppercase tracking-[0.2em]">KM Hiện Tại</p>
<div className="my-3 h-[1px] w-12 bg-gradient-to-r from-transparent via-gold to-transparent"></div>
<div className="flex items-center gap-1">
<span className="material-symbols-outlined text-white text-[14px]">flag</span>
<p className="text-xs font-bold text-white uppercase">Mốc: 5,000</p>
</div>
</div>
</div>
</div>
<div className="flex gap-2 justify-center flex-wrap relative z-10">
<div className="flex h-8 items-center gap-x-1.5 rounded-full bg-gradient-to-r from-white to-gray-100 text-polar-red-top px-4 shadow-lg border border-gold/30">
<span className="material-symbols-outlined text-[16px] font-bold">priority_high</span>
<p className="text-[10px] font-extrabold uppercase tracking-tight">Đến hạn</p>
</div>
<div className="flex h-8 items-center gap-x-1.5 rounded-full bg-white/10 text-white px-4 border border-white/20 backdrop-blur-sm">
<span className="material-symbols-outlined text-[16px]">schedule</span>
<p className="text-[10px] font-bold uppercase tracking-tight">Sắp đến</p>
</div>
</div>
<div className="flex flex-col gap-3 relative z-10">
<div className="flex justify-between items-end">
<p className="text-white text-sm font-bold uppercase tracking-wider">Tiến độ bảo dưỡng</p>
<p className="text-emerald-glow text-lg font-black italic">70%</p>
</div>
<div className="h-4 rounded-full bg-black/40 overflow-hidden p-[2px] border border-white/10">
<div className="h-full rounded-full bg-emerald-glow shadow-[0_0_15px_#2ECC71]" style={{ width: "70%" }}></div>
</div>
<p className="text-white/70 text-center text-xs font-medium">Bạn còn <span className="text-white font-bold">1,500 km</span> nữa đến lần bảo dưỡng tiếp theo.</p>
</div>
</div>
<div className="p-4">
<div className="relative overflow-hidden flex items-stretch justify-between gap-4 rounded-2xl bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] p-5 border border-gold/40 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
<div className="absolute -left-10 -bottom-10 w-32 h-32 bg-gold/20 rounded-full blur-3xl"></div>
<div className="flex flex-col gap-1.5 flex-[3_3_0px] relative z-10">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-gold text-[18px] fill-1">verified</span>
<p className="text-gold text-[10px] font-black tracking-[0.2em] uppercase">Đặc quyền Premium</p>
</div>
<p className="text-white text-xl font-black leading-tight">+500 ĐIỂM THƯỞNG</p>
<p className="text-white/60 text-[11px] font-medium leading-relaxed">Nhận ngay khi quý khách thực hiện bảo dưỡng đúng định kỳ tại cửa hàng.</p>
</div>
<div className="flex items-center justify-center flex-1 relative z-10">
<div className="relative">
<span className="material-symbols-outlined text-gold text-5xl drop-shadow-[0_0_12px_rgba(244,208,63,0.8)] fill-1">trophy</span>
<div className="absolute inset-0 bg-gold/20 blur-xl rounded-full scale-150"></div>
</div>
</div>
</div>
</div>
<div className="px-4 pb-8">
<div className="flex items-center justify-between mb-4 px-1">
<h3 className="text-white text-lg font-bold">ĐẠI LÝ GẦN BẠN</h3>
<span className="text-white/50 text-[10px] font-bold uppercase tracking-widest">3 Cửa hàng</span>
</div>
<div className="flex flex-col gap-4">
<div className="glass-card flex items-center gap-4 p-4 rounded-2xl border-white/20">
<div className="size-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/10">
<span className="material-symbols-outlined text-white">storefront</span>
</div>
<div className="flex-1">
<p className="text-white text-sm font-bold">Chi nhánh Lê Hồng Phong</p>
<p className="text-white/60 text-[11px]">609 Lê Hồng Phong, Q.10</p>
<div className="flex items-center gap-1 mt-1.5">
<span className="material-symbols-outlined text-white/80 text-[14px]">near_me</span>
<span className="text-[10px] font-bold text-white/80">1.2 km</span>
</div>
</div>
<button className="bg-white text-polar-red-top text-[10px] font-black py-2.5 px-4 rounded-xl shadow-lg active:scale-95 transition-transform uppercase border border-gold/20" onClick={() => router.push("/dat-lich-bao-duong")}>
                        ĐẶT LỊCH
                    </button>
</div>
<div className="glass-card flex items-center gap-4 p-4 rounded-2xl border-white/20">
<div className="size-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/10">
<span className="material-symbols-outlined text-white">storefront</span>
</div>
<div className="flex-1">
<p className="text-white text-sm font-bold">Chi nhánh Cách Mạng T8</p>
<p className="text-white/60 text-[11px]">324 CMT8, Quận 10</p>
<div className="flex items-center gap-1 mt-1.5">
<span className="material-symbols-outlined text-white/80 text-[14px]">near_me</span>
<span className="text-[10px] font-bold text-white/80">2.5 km</span>
</div>
</div>
<button className="bg-white/20 text-white text-[10px] font-black py-2.5 px-4 rounded-xl border border-white/30 hover:bg-white/30 transition-colors uppercase" onClick={() => router.push("/dat-lich-bao-duong")}>
                        ĐẶT LỊCH
                    </button>
</div>
</div>
</div>
<div className="flex flex-col items-center justify-center pb-12 pt-4">
<a className="text-white text-[11px] font-bold uppercase tracking-[0.1em] border-b border-white pb-1 active:opacity-60 transition-opacity" href="#" onClick={(e) => { e.preventDefault(); router.push("/chinh-sach-bao-duong"); }} >
                XEM CHÍNH SÁCH BẢO DƯỠNG
            </a>
</div>
</div>

    </>
  );
}
