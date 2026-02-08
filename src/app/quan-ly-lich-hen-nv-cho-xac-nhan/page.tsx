'use client';

import { useRouter } from 'next/navigation';

export default function QuanLyLichHenNvChoXacNhanPage() {
  const router = useRouter();

  return (
    <>
      <style jsx global>{`

        @layer base {
            body {
                @apply font-display text-white min-h-screen flex flex-col;
                background: linear-gradient(to bottom, #A3080C 0%, #D71921 100%);
                background-attachment: fixed;
            }
        }
        .noise-overlay {
            position: fixed;
            inset: 0;
            pointer-events: none;
            opacity: 0.04;
            background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuDn5_BuBXte84nOIXU61goYfRJlhiJEZ-YUGNccRaPv2XPoX0K-e7RtX4OKMRxEO67a7UFUQ23h0b6pl_V3WNbgLn7l_w4hDDI4GZWlA1BzpQ9ObQuGuhHnXpD4zdC_jUkW4lfD1KcElGB_HGErgj0czpkUsPKddLedkoi3Ykq1Yxd95NXai3bKnizeZe-Hk3NGduOsgzxPRRNYPZ0kkfaf_BUXND5CGvoep1-EwWw8xuG3HUhsnM3mSyW68iejsdSSm-k8ohdVKIep);
            z-index: 10;
        }
        .glow-sphere {
            position: fixed;
            width: 300px;
            height: 300px;
            background: radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0) 70%);
            border-radius: 50%;
            filter: blur(40px);
            pointer-events: none;
            z-index: 0;
        }
        .glass-card {
            background: rgba(255, 255, 255, 0.12);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.15), inset 0 0 0 1px rgba(255, 255, 255, 0.05);
        }
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
        .font-variation-fill-1 {
            font-variation-settings: "FILL" 1;
        }
        .pb-safe {
            padding-bottom: env(safe-area-inset-bottom);
        }
    

        body {
            min-height: max(844px, 100dvh);
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="noise-overlay"></div>
<div className="glow-sphere top-[10%] left-[-10%]"></div>
<div className="glow-sphere bottom-[20%] right-[-10%]"></div>
<nav className="sticky top-0 z-50 bg-transparent/5 backdrop-blur-xl border-b border-white/10">
<div className="flex items-center px-4 py-4 justify-between">
<div className="flex items-center gap-3">
<button className="p-1 -ml-1" onClick={() => router.back()}>
<span className="material-symbols-outlined text-white text-2xl">arrow_back_ios_new</span>
</button>
<h1 className="text-xl font-bold tracking-tight text-white">Quản lý lịch hẹn</h1>
</div>
<button className="relative p-2 rounded-full hover:bg-white/10 transition-colors" onClick={() => console.log('Clicked: notifications')}>
<span className="material-symbols-outlined text-2xl text-white">notifications</span>
<span className="absolute top-[10px] right-[10px] flex h-2.5 w-2.5">
<span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF3B30] border-2 border-[#A3080C]"></span>
</span>
</button>
</div>
</nav>
<div className="px-4 py-4 relative z-20">
<label className="relative flex items-center group">
<span className="material-symbols-outlined absolute left-4 text-white/60 group-focus-within:text-white transition-colors">search</span>
<input className="w-full h-12 pl-12 pr-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl focus:ring-2 focus:ring-white/50 text-base placeholder-white/40 text-white transition-all outline-none" placeholder="Tìm kiếm lịch hẹn..." type="text" />
</label>
</div>
<div className="sticky top-[73px] z-40 bg-transparent/5 backdrop-blur-md border-b border-white/10">
<div className="flex px-4 overflow-x-auto no-scrollbar gap-8">
<button className="flex items-center justify-center border-b-2 border-white text-white pb-3 pt-2 whitespace-nowrap" onClick={() => router.push('/quan-ly-lich-hen-nv-cho-xac-nhan')}>
<span className="text-sm font-bold">Chờ xác nhận (5)</span>
</button>
<button className="flex items-center justify-center border-b-2 border-transparent text-white/50 pb-3 pt-2 whitespace-nowrap" onClick={() => router.push('/quan-ly-lich-hen-nv-da-xac-nhan')}>
<span className="text-sm font-bold">Đã xác nhận (12)</span>
</button>
<button className="flex items-center justify-center border-b-2 border-transparent text-white/50 pb-3 pt-2 whitespace-nowrap" onClick={() => router.push('/quan-ly-lich-hen-nv-dang-xu-li')}>
<span className="text-sm font-bold">Đang xử lý (8)</span>
</button>
</div>
</div>
<main className="flex-1 overflow-y-auto pb-32 px-4 pt-4 space-y-4 relative z-10">
<div className="glass-card rounded-[24px] overflow-hidden transition-transform active:scale-[0.98]">
<div className="flex flex-col">
<div className="flex p-4 gap-4">
<div className="w-20 h-20 rounded-xl bg-cover bg-center shrink-0 border border-white/20 shadow-inner" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAsvp1sPqt-AdpeseeVkvTpJj-1_iuU0lDEPbaMY3PnjvQM0-eGMT6jf7A9MJq68BNMoAE4Qxn7wd6xWtzbTCO72OJj19tWj6Ofan5WDmnin7FWYRPR9zHgocU8QJVm3QdA_hB_M1YntlgD6f97IEpQiUSj9z0Q1nugGkAH_YYustm9zVaOkKi1QBvaNilErEk45-RVq5NDY-NR_OK_fxfxCm0euHv3_tcZYRzDGqDec5j_vO2pcVbvQyL8TD0GhT7FVNEDKk9MNfpF')" }}></div>
<div className="flex flex-col flex-1 min-w-0">
<div className="flex items-center gap-1.5 text-white text-[10px] font-bold mb-1 uppercase tracking-[0.1em]">
<span className="material-symbols-outlined text-[14px]">schedule</span>
                            09:00 | Hôm nay, 28/10
                        </div>
<h3 className="text-lg font-bold truncate leading-none mb-1 text-white">Trần Anh Tuấn</h3>
<p className="text-sm text-white/70 truncate">iPhone 15 Pro Max - Thay màn hình</p>
<div className="flex items-center gap-1 mt-2 text-xs text-white/50">
<span className="material-symbols-outlined text-sm">location_on</span>
<span>79 Trần Quang Khải, Q.1</span>
</div>
</div>
</div>
<div className="flex gap-3 px-4 pb-4">
<button className="flex-1 h-11 border border-white/30 text-white font-bold text-sm rounded-xl hover:bg-white/10 active:bg-white/20 transition-all backdrop-blur-sm" onClick={() => console.log('Clicked: Hủy/Dời lịch')}>
                        Hủy/Dời lịch
                    </button>
<button className="flex-1 h-11 bg-white text-[#A3080C] font-bold text-sm rounded-xl hover:bg-white/90 active:bg-white/80 transition-all shadow-xl shadow-black/10" onClick={() => router.push("/chi-tiet-and-cap-nhat-lich-hen")}>
                        Xác nhận
                    </button>
</div>
</div>
</div>
<div className="glass-card rounded-[24px] overflow-hidden transition-transform active:scale-[0.98]">
<div className="flex flex-col">
<div className="flex p-4 gap-4">
<div className="w-20 h-20 rounded-xl bg-cover bg-center shrink-0 border border-white/20" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCcLUeuxZ2L5eWPBU2nYpsb40DTmJEmrfIHvOyRCe_euELKIT2JD4YeyZu6hJIc0RoOr0pJNbTD1X3S3wLwHl0K3Nbo5fCMlcNkC_IALgGuf6khMnaX2E_rKslefG_vYKDmkBVkeAsO9Usq2qBzQNuEnkFkjttpmPMIujqsuFznkGuGJZ8eB2yHLGKW1v3eNuefWtsTIIB5BLdqpPbptcoAhUrJrj4UfT_vWgD9JdLpT-egcVR3eVkAK-qi6jGZI9HRnHEmrtYF5fyz')" }}></div>
<div className="flex flex-col flex-1 min-w-0">
<div className="flex items-center gap-1.5 text-white text-[10px] font-bold mb-1 uppercase tracking-[0.1em]">
<span className="material-symbols-outlined text-[14px]">schedule</span>
                            14:30 | 29/10/2023
                        </div>
<h3 className="text-lg font-bold truncate leading-none mb-1 text-white">Nguyễn Thị Thùy</h3>
<p className="text-sm text-white/70 truncate">Samsung S23 Ultra - Ép kính</p>
<div className="flex items-center gap-1 mt-2 text-xs text-white/50">
<span className="material-symbols-outlined text-sm">location_on</span>
<span>385 Quang Trung, Gò Vấp</span>
</div>
</div>
</div>
<div className="flex gap-3 px-4 pb-4">
<button className="flex-1 h-11 border border-white/30 text-white font-bold text-sm rounded-xl" onClick={() => console.log('Clicked: Hủy/Dời lịch')}>
                        Hủy/Dời lịch
                    </button>
<button className="flex-1 h-11 bg-white text-[#A3080C] font-bold text-sm rounded-xl shadow-xl" onClick={() => router.push("/chi-tiet-and-cap-nhat-lich-hen")}>
                        Xác nhận
                    </button>
</div>
</div>
</div>
<div className="glass-card rounded-[24px] overflow-hidden transition-transform active:scale-[0.98]">
<div className="flex flex-col">
<div className="flex p-4 gap-4">
<div className="w-20 h-20 rounded-xl bg-cover bg-center shrink-0 border border-white/20" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDJeA1wDplliH2_gDv9q3ZyyNcAqXrWXcq7Yh0WjN4qBkaLAenyDUavtMMP8PVztIm2IFH2-EXfZ_HpCFt6iPy9y8_OJM01RUTsmuv-BA3smggwgdoDIQRwMOTiCRO4DU_KEm8rZIN2E0I6XwyEfJavDa5snvxmgcSeq4WatSb3epGdkOFRFZvs1wafESsIEU92_Od8zzVBpkq9GmeXXWnikZYo_GF-IWAs2Cu1VpQx24P-45T1hTFL9aJlHTlWJ1zCFtHBoxK4EQgi')" }}></div>
<div className="flex flex-col flex-1 min-w-0">
<div className="flex items-center gap-1.5 text-white text-[10px] font-bold mb-1 uppercase tracking-[0.1em]">
<span className="material-symbols-outlined text-[14px]">schedule</span>
                            16:00 | 30/10/2023
                        </div>
<h3 className="text-lg font-bold truncate leading-none mb-1 text-white">Lê Minh Hoàng</h3>
<p className="text-sm text-white/70 truncate">iPad Pro M2 - Lỗi Face ID</p>
<div className="flex items-center gap-1 mt-2 text-xs text-white/50">
<span className="material-symbols-outlined text-sm">location_on</span>
<span>11 Âu Cơ, Q. Tân Bình</span>
</div>
</div>
</div>
<div className="flex gap-3 px-4 pb-4">
<button className="flex-1 h-11 border border-white/30 text-white font-bold text-sm rounded-xl" onClick={() => console.log('Clicked: Hủy/Dời lịch')}>
                        Hủy/Dời lịch
                    </button>
<button className="flex-1 h-11 bg-white text-[#A3080C] font-bold text-sm rounded-xl shadow-xl" onClick={() => router.push("/chi-tiet-and-cap-nhat-lich-hen")}>
                        Xác nhận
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
<span className="material-symbols-outlined text-[28px]">confirmation_number</span>
<span className="text-[10px] font-semibold">Ưu đãi</span>
</a>
<a className="flex flex-col items-center gap-1 text-white/40" href="#" onClick={(e) => { e.preventDefault(); router.push("/qua-tich-luy"); }} >
<span className="material-symbols-outlined text-[28px]">card_giftcard</span>
<span className="text-[10px] font-semibold">Quà</span>
</a>
<a className="flex flex-col items-center gap-1 text-white/40" href="#" onClick={(e) => { e.preventDefault(); router.push("/tai-khoan"); }} >
<span className="material-symbols-outlined text-[28px]">person</span>
<span className="text-[10px] font-semibold">Tài khoản</span>
</a>
</div>
<div className="h-4"></div>
</footer>

    </>
  );
}
