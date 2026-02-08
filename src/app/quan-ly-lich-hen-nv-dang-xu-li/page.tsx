'use client';

import { useRouter } from 'next/navigation';

export default function QuanLyLichHenNvDangXuLiPage() {
  const router = useRouter();

  return (
    <>
      <style jsx global>{`

        @layer base {
            body {
                @apply font-display text-white min-h-screen flex flex-col;
                background: linear-gradient(180deg, #A3080C 0%, #D71921 100%);
                background-attachment: fixed;
            }
        }
        .noise-overlay {
            position: fixed;
            inset: 0;
            pointer-events: none;
            opacity: 0.12;
            background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuD3WlXaACtjqg0VrbxD48eSXH7Y4OT-dfke21qPyJX7Ar9U8qR7OHbqipJwNXo1rzqo6k7KGMUcxG2oAu-rNdac8CzeWDUxZsPvNp-FVVUXuzcEOlqdXFnXyg1V8oxYEGG4mfC1H-R_k1iUjcCCSY4RfOKeZHE-VP4Oi8gv-Ih0pyMOFBtoLyTp5V2rPs_qKwQHlXrsonNNl_WXNFNDjNLj_dm-W_8e5MlGNnrc6Z5sLFGQmStN8YPpeXH2onVmzBLbaUQu41ILPPNq);
            z-index: 1;
        }
        .glow-sphere {
            position: fixed;
            width: 500px;
            height: 500px;
            background: radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0) 70%);
            border-radius: 50%;
            filter: blur(60px);
            pointer-events: none;
            z-index: 0;
        }
        .glass-card {
            background: rgba(255, 255, 255, 0.12);
            backdrop-filter: blur(25px);
            -webkit-backdrop-filter: blur(25px);
            border: 1px solid rgba(255, 255, 255, 0.25);
            box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.15), inset 0 0 0 1px rgba(255, 255, 255, 0.1);
            border-radius: 24px;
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
            min-height: max(884px, 100dvh);
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="noise-overlay"></div>
<div className="glow-sphere top-[-10%] left-[-20%]"></div>
<div className="glow-sphere bottom-[20%] right-[-20%]"></div>
<nav className="sticky top-0 z-50 bg-[#A3080C]/80 backdrop-blur-2xl border-b border-white/10">
<div className="flex items-center px-4 py-4 justify-between">
<div className="flex items-center gap-3">
<button className="p-1 -ml-1" onClick={() => router.back()}>
<span className="material-symbols-outlined text-white text-2xl">arrow_back_ios_new</span>
</button>
<h1 className="text-xl font-extrabold tracking-tight text-white">Quản lý lịch hẹn</h1>
</div>
<button className="relative p-2 rounded-full hover:bg-white/10 transition-colors" onClick={() => console.log('Clicked: notifications')}>
<span className="material-symbols-outlined text-2xl text-white">notifications</span>
<span className="absolute top-2.5 right-2.5 flex h-2.5 w-2.5">
<span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF3B30] border-2 border-[#A3080C]"></span>
</span>
</button>
</div>
</nav>
<div className="px-4 pt-4 relative z-40">
<div className="relative flex items-center">
<span className="material-symbols-outlined absolute left-4 text-white/50 text-xl">search</span>
<input className="w-full bg-white/10 border-white/20 rounded-2xl py-3.5 pl-12 pr-4 text-sm text-white placeholder:text-white/40 focus:ring-1 focus:ring-white/30 focus:border-white/30 transition-all outline-none" placeholder="Tìm kiếm lịch hẹn..." type="text" />
</div>
</div>
<div className="sticky top-[73px] z-40 bg-transparent">
<div className="flex px-4 overflow-x-auto no-scrollbar gap-2">
<button className="flex items-center justify-center border-b-2 border-transparent text-white/50 pb-3 pt-6 whitespace-nowrap px-3 transition-colors" onClick={() => router.push('/quan-ly-lich-hen-nv-cho-xac-nhan')}>
<span className="text-[13px] font-bold">Chờ xác nhận (5)</span>
</button>
<button className="flex items-center justify-center border-b-2 border-transparent text-white/50 pb-3 pt-6 whitespace-nowrap px-3 transition-colors" onClick={() => router.push('/quan-ly-lich-hen-nv-da-xac-nhan')}>
<span className="text-[13px] font-bold">Đã xác nhận (12)</span>
</button>
<button className="flex items-center justify-center border-b-2 border-white text-white pb-3 pt-6 whitespace-nowrap px-3 transition-colors" onClick={() => router.push('/quan-ly-lich-hen-nv-dang-xu-li')}>
<span className="text-[13px] font-bold">Đang xử lý (8)</span>
</button>
</div>
</div>
<main className="flex-1 overflow-y-auto pb-32 px-4 pt-6 space-y-4 relative z-10">
<div className="glass-card overflow-hidden">
<div className="flex flex-col">
<div className="flex p-4 gap-4">
<div className="w-20 h-20 rounded-2xl bg-cover bg-center shrink-0 border border-white/20 shadow-inner" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCcLUeuxZ2L5eWPBU2nYpsb40DTmJEmrfIHvOyRCe_euELKIT2JD4YeyZu6hJIc0RoOr0pJNbTD1X3S3wLwHl0K3Nbo5fCMlcNkC_IALgGuf6khMnaX2E_rKslefG_vYKDmkBVkeAsO9Usq2qBzQNuEnkFkjttpmPMIujqsuFznkGuGJZ8eB2yHLGKW1v3eNuefWtsTIIB5BLdqpPbptcoAhUrJrj4UfT_vWgD9JdLpT-egcVR3eVkAK-qi6jGZI9HRnHEmrtYF5fyz')" }}></div>
<div className="flex flex-col flex-1 min-w-0">
<div className="flex items-center justify-between mb-0.5">
<h3 className="text-lg font-bold truncate text-white">Nguyễn Thị Thùy</h3>
<span className="text-[10px] font-medium text-white/50">#DV-8842</span>
</div>
<p className="text-sm text-white/80 truncate mb-1.5">Samsung S23 Ultra - Ép kính</p>
<div className="flex items-center gap-1.5">
<div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 text-white text-[10px] font-bold uppercase tracking-wider">
<span className="material-symbols-outlined text-[14px]">history_toggle_off</span>
                                Đang sửa chữa
                            </div>
</div>
</div>
</div>
<div className="flex gap-3 px-4 pb-4">
<button className="flex-1 h-11 border border-white/40 text-white font-bold text-sm rounded-xl hover:bg-white/10 active:scale-95 transition-all" onClick={() => console.log('Clicked: Cập nhật tiến độ')}>
                        Cập nhật tiến độ
                    </button>
<button className="flex-1 h-11 bg-white text-[#A3080C] font-bold text-sm rounded-xl hover:bg-white/90 active:scale-95 transition-all shadow-lg" onClick={() => console.log('Clicked: Hoàn thành')}>
                        Hoàn thành
                    </button>
</div>
</div>
</div>
<div className="glass-card overflow-hidden">
<div className="flex flex-col">
<div className="flex p-4 gap-4">
<div className="w-20 h-20 rounded-2xl bg-cover bg-center shrink-0 border border-white/20 shadow-inner" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAsvp1sPqt-AdpeseeVkvTpJj-1_iuU0lDEPbaMY3PnjvQM0-eGMT6jf7A9MJq68BNMoAE4Qxn7wd6xWtzbTCO72OJj19tWj6Ofan5WDmnin7FWYRPR9zHgocU8QJVm3QdA_hB_M1YntlgD6f97IEpQiUSj9z0Q1nugGkAH_YYustm9zVaOkKi1QBvaNilErEk45-RVq5NDY-NR_OK_fxfxCm0euHv3_tcZYRzDGqDec5j_vO2pcVbvQyL8TD0GhT7FVNEDKk9MNfpF')" }}></div>
<div className="flex flex-col flex-1 min-w-0">
<div className="flex items-center justify-between mb-0.5">
<h3 className="text-lg font-bold truncate text-white">Lê Văn Tám</h3>
<span className="text-[10px] font-medium text-white/50">#DV-9012</span>
</div>
<p className="text-sm text-white/80 truncate mb-1.5">iPhone 15 Pro Max - Vệ sinh máy</p>
<div className="flex items-center gap-1.5">
<div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 text-white text-[10px] font-bold uppercase tracking-wider">
<span className="material-symbols-outlined text-[14px]">history_toggle_off</span>
                                Đang kiểm tra
                            </div>
</div>
</div>
</div>
<div className="flex gap-3 px-4 pb-4">
<button className="flex-1 h-11 border border-white/40 text-white font-bold text-sm rounded-xl hover:bg-white/10 active:scale-95 transition-all" onClick={() => console.log('Clicked: Cập nhật tiến độ')}>
                        Cập nhật tiến độ
                    </button>
<button className="flex-1 h-11 bg-white text-[#A3080C] font-bold text-sm rounded-xl hover:bg-white/90 active:scale-95 transition-all shadow-lg" onClick={() => console.log('Clicked: Hoàn thành')}>
                        Hoàn thành
                    </button>
</div>
</div>
</div>
<div className="glass-card overflow-hidden">
<div className="flex flex-col">
<div className="flex p-4 gap-4">
<div className="w-20 h-20 rounded-2xl bg-cover bg-center shrink-0 border border-white/20 shadow-inner" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDJeA1wDplliH2_gDv9q3ZyyNcAqXrWXcq7Yh0WjN4qBkaLAenyDUavtMMP8PVztIm2IFH2-EXfZ_HpCFt6iPy9y8_OJM01RUTsmuv-BA3smggwgdoDIQRwMOTiCRO4DU_KEm8rZIN2E0I6XwyEfJavDa5snvxmgcSeq4WatSb3epGdkOFRFZvs1wafESsIEU92_Od8zzVBpkq9GmeXXWnikZYo_GF-IWAs2Cu1VpQx24P-45T1hTFL9aJlHTlWJ1zCFtHBoxK4EQgi')" }}></div>
<div className="flex flex-col flex-1 min-w-0">
<div className="flex items-center justify-between mb-0.5">
<h3 className="text-lg font-bold truncate text-white">Phạm Minh Khôi</h3>
<span className="text-[10px] font-medium text-white/50">#DV-7731</span>
</div>
<p className="text-sm text-white/80 truncate mb-1.5">MacBook Air M2 - Thay bàn phím</p>
<div className="flex items-center gap-1.5">
<div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 text-white text-[10px] font-bold uppercase tracking-wider">
<span className="material-symbols-outlined text-[14px]">history_toggle_off</span>
                                Đang sửa chữa
                            </div>
</div>
</div>
</div>
<div className="flex gap-3 px-4 pb-4">
<button className="flex-1 h-11 border border-white/40 text-white font-bold text-sm rounded-xl hover:bg-white/10 active:scale-95 transition-all" onClick={() => console.log('Clicked: Cập nhật tiến độ')}>
                        Cập nhật tiến độ
                    </button>
<button className="flex-1 h-11 bg-white text-[#A3080C] font-bold text-sm rounded-xl hover:bg-white/90 active:scale-95 transition-all shadow-lg" onClick={() => console.log('Clicked: Hoàn thành')}>
                        Hoàn thành
                    </button>
</div>
</div>
</div>
</main>
<footer className="fixed bottom-0 left-0 right-0 bg-[#D71921]/10 backdrop-blur-2xl border-t border-white/10 px-2 pb-safe z-50">
<div className="flex justify-around items-center h-16 max-w-lg mx-auto">
<a className="flex flex-col items-center gap-1 text-white/40" href="#" onClick={(e) => { e.preventDefault(); router.push("/landing-page"); }} >
<span className="material-symbols-outlined text-[28px]">home</span>
<span className="text-[10px] font-semibold">Home</span>
</a>
<a className="flex flex-col items-center gap-1 text-white/40" href="#" onClick={(e) => { e.preventDefault(); router.push("/uu-dai"); }} >
<span className="material-symbols-outlined text-[28px]">local_offer</span>
<span className="text-[10px] font-semibold">Ưu đãi</span>
</a>
<a className="flex flex-col items-center gap-1 text-white/40" href="#" onClick={(e) => { e.preventDefault(); router.push("/qua-tich-luy"); }} >
<span className="material-symbols-outlined text-[28px]">featured_seasonal_and_gifts</span>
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
