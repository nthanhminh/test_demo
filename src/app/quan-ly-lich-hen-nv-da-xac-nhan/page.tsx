'use client';

import { useRouter } from 'next/navigation';

export default function QuanLyLichHenNvDaXacNhanPage() {
  const router = useRouter();

  return (
    <>
      <style jsx global>{`

        @layer base {
            body {
                @apply font-display text-white min-h-screen flex flex-col relative overflow-x-hidden;
                background: linear-gradient(180deg, #A3080C 0%, #D71921 100%);
                background-attachment: fixed;
            }
        }
        .noise-overlay {
            position: fixed;
            inset: 0;
            pointer-events: none;
            opacity: 0.05;
            background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuDCFglzxmb0LqAIbGcEn-FCJ4FzGLT01K6zrhYwrSxkGBodGWtK35B6DPCxAn3x3cdO7qGSiSgsk-f-S4Ijn6h2G-rAL_R-GanfhUNy6Dp1GHnOn7lRtPXDOQWe4MaNFFjsA3DEhpYWh5YeoDqcVyyuLiRp-zr-AdSsdDt0pF6hsqZ0sNvtSefn-0xb4_dI65OFaqjcV2dPNDPU13UTMivzhXgrfzo2_io0VhKzMmXzqDprfw12SWxGlDQuqDId1HywIzGG8wJ9Ixms);
            z-index: 5;
        }
        .glass-card {
            background: rgba(255, 255, 255, 0.12);
            backdrop-filter: blur(25px);
            -webkit-backdrop-filter: blur(25px);
            border: 1px solid rgba(255, 255, 255, 0.25);
            box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.15), inset 0 0 20px rgba(255, 255, 255, 0.05);
        }
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
        .pb-safe {
            padding-bottom: env(safe-area-inset-bottom);
        }
        .active-tab-indicator {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            height: 3px;
            background: white;
            border-radius: 3px 3px 0 0;
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="noise-overlay"></div>
<header className="sticky top-0 z-50 bg-white/5 backdrop-blur-xl border-b border-white/10">
<div className="flex items-center px-4 h-16 justify-between">
<div className="cursor-pointer flex items-center gap-3" onClick={() => router.back()}><span className="material-symbols-outlined text-white text-2xl cursor-pointer">arrow_back_ios_new</span>
<h1 className="text-lg font-bold tracking-tight text-white">Quản lý lịch hẹn</h1>
</div>
<button className="relative p-2 rounded-full hover:bg-white/10 transition-colors" onClick={() => console.log('Clicked: notifications')}>
<span className="material-symbols-outlined text-2xl text-white">notifications</span>
<span className="absolute top-2.5 right-2.5 flex h-2 w-2">
<span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF3B30] border border-white/20"></span>
</span>
</button>
</div>
</header>
<div className="px-4 py-4 relative z-20">
<label className="relative flex items-center group">
<span className="material-symbols-outlined absolute left-4 text-white/60 group-focus-within:text-white transition-colors">search</span>
<input className="w-full h-12 pl-12 pr-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl focus:ring-2 focus:ring-white/50 text-base placeholder-white/40 text-white transition-all outline-none" placeholder="Tìm kiếm lịch hẹn..." type="text" />
</label>
</div>
<div className="sticky top-16 z-40 bg-white/5 backdrop-blur-md border-b border-white/10">
<div className="flex px-4 overflow-x-auto no-scrollbar gap-8">
<button className="flex flex-col items-center justify-center text-white/50 pb-3 pt-2 whitespace-nowrap relative" onClick={() => router.push('/quan-ly-lich-hen-nv-cho-xac-nhan')}>
<span className="text-[14px] font-bold">Chờ xác nhận (5)</span>
</button>
<button className="flex flex-col items-center justify-center text-white pb-3 pt-2 whitespace-nowrap relative" onClick={() => router.push('/quan-ly-lich-hen-nv-da-xac-nhan')}>
<span className="text-[14px] font-bold">Đã xác nhận (12)</span>
<div className="active-tab-indicator"></div>
</button>
<button className="flex flex-col items-center justify-center text-white/50 pb-3 pt-2 whitespace-nowrap relative" onClick={() => router.push('/quan-ly-lich-hen-nv-dang-xu-li')}>
<span className="text-[14px] font-bold">Đang xử lý (8)</span>
</button>
</div>
</div>
<main className="flex-1 overflow-y-auto pb-32 px-4 pt-4 space-y-4 relative z-10">
<div className="glass-card rounded-2xl overflow-hidden transition-transform active:scale-[0.98]">
<div className="flex flex-col">
<div className="flex p-4 gap-4">
<div className="w-20 h-20 rounded-xl bg-cover bg-center shrink-0 border border-white/30 shadow-lg" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAsvp1sPqt-AdpeseeVkvTpJj-1_iuU0lDEPbaMY3PnjvQM0-eGMT6jf7A9MJq68BNMoAE4Qxn7wd6xWtzbTCO72OJj19tWj6Ofan5WDmnin7FWYRPR9zHgocU8QJVm3QdA_hB_M1YntlgD6f97IEpQiUSj9z0Q1nugGkAH_YYustm9zVaOkKi1QBvaNilErEk45-RVq5NDY-NR_OK_fxfxCm0euHv3_tcZYRzDGqDec5j_vO2pcVbvQyL8TD0GhT7FVNEDKk9MNfpF')" }}></div>
<div className="flex flex-col flex-1 min-w-0">
<div className="flex items-center gap-1.5 text-white text-[10px] font-bold mb-1 uppercase tracking-[0.05em]">
<span className="material-symbols-outlined text-[14px]">schedule</span>
                            09:00 | Hôm nay, 28/10
                        </div>
<h3 className="text-lg font-bold truncate leading-tight mb-0.5 text-white">Trần Anh Tuấn</h3>
<p className="text-sm text-white/80 truncate">iPhone 15 Pro Max - Thay màn hình</p>
<div className="flex items-center gap-1 mt-2 text-xs text-white/60">
<span className="material-symbols-outlined text-sm">location_on</span>
<span className="truncate">79 Trần Quang Khải, Q.1</span>
</div>
</div>
</div>
<div className="flex gap-3 px-4 pb-4">
<button className="flex-1 h-11 border border-white/40 text-white font-bold text-sm rounded-xl hover:bg-white/10 active:bg-white/20 transition-all backdrop-blur-sm" onClick={() => console.log('Clicked: Dời lịch')}>
                        Dời lịch
                    </button>
<button className="flex-1 h-11 bg-white text-polarize-top font-bold text-sm rounded-xl hover:bg-white/90 active:bg-white/80 transition-all shadow-lg" onClick={() => router.push("/chi-tiet-and-cap-nhat-lich-hen")}>
                        Bắt đầu xử lý
                    </button>
</div>
</div>
</div>
<div className="glass-card rounded-2xl overflow-hidden transition-transform active:scale-[0.98]">
<div className="flex flex-col">
<div className="flex p-4 gap-4">
<div className="w-20 h-20 rounded-xl bg-cover bg-center shrink-0 border border-white/30 shadow-lg" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCcLUeuxZ2L5eWPBU2nYpsb40DTmJEmrfIHvOyRCe_euELKIT2JD4YeyZu6hJIc0RoOr0pJNbTD1X3S3wLwHl0K3Nbo5fCMlcNkC_IALgGuf6khMnaX2E_rKslefG_vYKDmkBVkeAsO9Usq2qBzQNuEnkFkjttpmPMIujqsuFznkGuGJZ8eB2yHLGKW1v3eNuefWtsTIIB5BLdqpPbptcoAhUrJrj4UfT_vWgD9JdLpT-egcVR3eVkAK-qi6jGZI9HRnHEmrtYF5fyz')" }}></div>
<div className="flex flex-col flex-1 min-w-0">
<div className="flex items-center gap-1.5 text-white text-[10px] font-bold mb-1 uppercase tracking-[0.05em]">
<span className="material-symbols-outlined text-[14px]">schedule</span>
                            14:30 | 29/10/2023
                        </div>
<h3 className="text-lg font-bold truncate leading-tight mb-0.5 text-white">Nguyễn Thị Thùy</h3>
<p className="text-sm text-white/80 truncate">Samsung S23 Ultra - Ép kính</p>
<div className="flex items-center gap-1 mt-2 text-xs text-white/60">
<span className="material-symbols-outlined text-sm">location_on</span>
<span className="truncate">385 Quang Trung, Gò Vấp</span>
</div>
</div>
</div>
<div className="flex gap-3 px-4 pb-4">
<button className="flex-1 h-11 border border-white/40 text-white font-bold text-sm rounded-xl hover:bg-white/10 active:bg-white/20 transition-all backdrop-blur-sm" onClick={() => console.log('Clicked: Dời lịch')}>
                        Dời lịch
                    </button>
<button className="flex-1 h-11 bg-white text-polarize-top font-bold text-sm rounded-xl hover:bg-white/90 active:bg-white/80 transition-all shadow-lg" onClick={() => router.push("/chi-tiet-and-cap-nhat-lich-hen")}>
                        Bắt đầu xử lý
                    </button>
</div>
</div>
</div>
<div className="glass-card rounded-2xl overflow-hidden transition-transform active:scale-[0.98]">
<div className="flex flex-col">
<div className="flex p-4 gap-4">
<div className="w-20 h-20 rounded-xl bg-cover bg-center shrink-0 border border-white/30 shadow-lg" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDJeA1wDplliH2_gDv9q3ZyyNcAqXrWXcq7Yh0WjN4qBkaLAenyDUavtMMP8PVztIm2IFH2-EXfZ_HpCFt6iPy9y8_OJM01RUTsmuv-BA3smggwgdoDIQRwMOTiCRO4DU_KEm8rZIN2E0I6XwyEfJavDa5snvxmgcSeq4WatSb3epGdkOFRFZvs1wafESsIEU92_Od8zzVBpkq9GmeXXWnikZYo_GF-IWAs2Cu1VpQx24P-45T1hTFL9aJlHTlWJ1zCFtHBoxK4EQgi')" }}></div>
<div className="flex flex-col flex-1 min-w-0">
<div className="flex items-center gap-1.5 text-white text-[10px] font-bold mb-1 uppercase tracking-[0.05em]">
<span className="material-symbols-outlined text-[14px]">schedule</span>
                            16:00 | 30/10/2023
                        </div>
<h3 className="text-lg font-bold truncate leading-tight mb-0.5 text-white">Lê Minh Hoàng</h3>
<p className="text-sm text-white/80 truncate">iPad Pro M2 - Lỗi Face ID</p>
<div className="flex items-center gap-1 mt-2 text-xs text-white/60">
<span className="material-symbols-outlined text-sm">location_on</span>
<span className="truncate">11 Âu Cơ, Q. Tân Bình</span>
</div>
</div>
</div>
<div className="flex gap-3 px-4 pb-4">
<button className="flex-1 h-11 border border-white/40 text-white font-bold text-sm rounded-xl hover:bg-white/10 active:bg-white/20 transition-all backdrop-blur-sm" onClick={() => console.log('Clicked: Dời lịch')}>
                        Dời lịch
                    </button>
<button className="flex-1 h-11 bg-white text-polarize-top font-bold text-sm rounded-xl hover:bg-white/90 active:bg-white/80 transition-all shadow-lg" onClick={() => router.push("/chi-tiet-and-cap-nhat-lich-hen")}>
                        Bắt đầu xử lý
                    </button>
</div>
</div>
</div>
</main>
<footer className="fixed bottom-0 left-0 right-0 bg-white/10 backdrop-blur-2xl border-t border-white/10 px-2 pb-safe z-50">
<div className="flex justify-around items-center h-16 max-w-lg mx-auto">
<a className="flex flex-col items-center gap-1 text-white/40" href="#" onClick={(e) => { e.preventDefault(); router.push("/landing-page"); }} >
<span className="material-symbols-outlined text-[28px]">home</span>
<span className="text-[10px] font-semibold">Home</span>
</a>
<a className="flex flex-col items-center gap-1 text-white/40" href="#" onClick={(e) => { e.preventDefault(); router.push("/uu-dai"); }} >
<span className="material-symbols-outlined text-[28px]">sell</span>
<span className="text-[10px] font-semibold">Ưu đãi</span>
</a>
<a className="flex flex-col items-center gap-1 text-white/40" href="#" onClick={(e) => { e.preventDefault(); router.push("/qua-tich-luy"); }} >
<span className="material-symbols-outlined text-[28px]">featured_seasonal_and_gifts</span>
<span className="text-[10px] font-semibold">Quà</span>
</a>
<a className="flex flex-col items-center gap-1 text-white/40" href="#" onClick={(e) => { e.preventDefault(); router.push("/tai-khoan"); }} >
<span className="material-symbols-outlined text-[28px]">account_circle</span>
<span className="text-[10px] font-semibold">Tài khoản</span>
</a>
</div>
</footer>

    </>
  );
}
