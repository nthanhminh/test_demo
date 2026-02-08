'use client';

import { useRouter } from 'next/navigation';

export default function DatLichBaoDuongPage() {
  const router = useRouter();

  return (
    <>
      <style jsx global>{`

        :root {
            --glass-bg: rgba(255, 255, 255, 0.12);
            --glass-border: rgba(255, 255, 255, 0.2);
            --gold-gradient: linear-gradient(135deg, #D4AF37 0%, #F9E498 50%, #B8860B 100%);
            --polarize-gradient: linear-gradient(180deg, #A3080C 0%, #D71921 100%);
        }
        body {
            font-family: "Manrope", sans-serif;
            -webkit-tap-highlight-color: transparent;
            background: var(--polarize-gradient);
            background-attachment: fixed;
        }
        .grain-texture {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1;
            opacity: 0.22;
            background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuDdok5Jfp0b6-cdjG8LTZPA4Y77GeCe_EMVBPBn1_OJJsCu2I7hgKyeJjRxki_s1e5u0vvA8UGfBiSfcxhnMGOvXjAdwfvjHaxRS8_uFtSM4LgOZVKAItmp3MmPF6Krp06c7f6EdLdHdEvO7kSYaqXPfB62AoUWlBGFTsClTE6aw9W7r56V2QUP9BR-r7PGdq5gu8chkkpWw6SHRP-chXfY4Q9dMSmAK2Wx0d1SJSjtruyjYMQae-2rh7_n1bBje7wfsqgzkeZfAPV6);
            mix-blend-mode: overlay;
        }
        .glass-card {
            background: var(--glass-bg);
            backdrop-filter: blur(25px);
            -webkit-backdrop-filter: blur(25px);
            border: 1px solid var(--glass-border);
        }
        .gold-glow {
            box-shadow: 0 0 30px rgba(212, 175, 55, 0.3);
        }
        .gold-border-line {
            border: 1.5px solid #D4AF37;
        }
        .gold-text-gradient {
            background: var(--gold-gradient);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar {
            display: none;
        }
        main {
            position: relative;
            z-index: 2;
        }
    

        body {
            min-height: 100dvh;
        }
        body {
            min-height: max(884px, 100dvh);
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="grain-texture"></div>
<header className="sticky top-0 z-50 bg-transparent">
<div className="flex items-center p-6 justify-between max-w-md mx-auto">
<button className="text-white p-2 -ml-2 rounded-full hover:bg-white/10 transition-colors" onClick={() => router.back()}>
<span className="material-symbols-outlined">arrow_back_ios_new</span>
</button>
<h1 className="text-sm font-extrabold uppercase tracking-[0.2em] leading-tight flex-1 text-center">Đặt lịch bảo dưỡng</h1>
<div className="w-10"></div>
</div>
</header>
<main className="flex-1 w-full max-w-md mx-auto px-5 pb-12">
<div className="flex w-full flex-row items-center justify-center gap-2.5 py-4 mb-2">
<div className="h-1 w-8 rounded-full bg-white"></div>
<div className="h-1 w-8 rounded-full bg-white/30"></div>
<div className="h-1 w-8 rounded-full bg-white/30"></div>
</div>
<section className="mb-8">
<h3 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 opacity-70">Sản phẩm của bạn</h3>
<div className="glass-card gold-glow rounded-[2rem] p-6 flex items-center gap-4 relative overflow-hidden">
<div className="absolute -top-10 -right-10 w-40 h-40 bg-gold-metallic/20 blur-[50px] rounded-full"></div>
<div className="flex-1 relative z-10">
<p className="text-white text-xl font-black tracking-tight leading-none mb-1">iPhone 15 Pro Max</p>
<p className="text-gold-light font-bold text-[10px] tracking-[0.15em] uppercase opacity-90">VN/A - 2023.09</p>
<div className="mt-4 inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[9px] font-bold uppercase tracking-widest">
                        Silver Titanium
                    </div>
</div>
<div className="w-24 h-24 bg-center bg-no-repeat bg-contain relative z-10 drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDslRX-tY44h5b3V16_yPxDllBu0CZ_cMoxu2D8ECW36GqMJh7GkSzqOsEZrcrlQGKN9L4QnT6N6mToLwL8PhCZ3Q_3i3O3eupPrYUs1tjYAQfVwq2Ef1AYdkNspOHxchMHf9o-l1_gr_g0jk3SCmHv_oUXXHmtipw8LN5NMWXGUTgdUzBecngxzNUBck2CW_nl2szTSPRO7Fsc7d_L_mkOAUMUnTCAXMZFI65X73TlOSj2IWrfpt1tzvi-7A7Zc9oZKF5AFSRT-LV3")' }}></div>
</div>
</section>
<section className="mb-8">
<h3 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 opacity-70">Chọn loại dịch vụ</h3>
<div className="grid grid-cols-2 gap-4">
<button className="glass-card gold-border-line flex flex-col items-start gap-4 p-5 rounded-[2rem] relative overflow-hidden bg-white/5 shadow-xl" onClick={() => console.log('Clicked: check verified_user BẢO HÀNH & SỬA CHỮA')}>
<div className="absolute top-4 right-4 bg-gold-metallic rounded-full p-1 shadow-lg">
<span className="material-symbols-outlined text-white text-[14px] font-black">check</span>
</div>
<span className="material-symbols-outlined text-3xl gold-text-gradient font-light">verified_user</span>
<span className="text-[10px] font-black uppercase tracking-widest text-left leading-tight gold-text-gradient">BẢO HÀNH & <br />SỬA CHỮA</span>
</button>
<button className="glass-card flex flex-col items-start gap-4 p-5 rounded-[2rem] opacity-40 grayscale border-white/10" onClick={() => console.log('Clicked: cleaning_services Vệ sinh Sản phẩm')}>
<span className="material-symbols-outlined text-3xl text-white/80 font-light">cleaning_services</span>
<span className="text-[10px] font-bold uppercase tracking-widest text-left leading-tight">Vệ sinh <br />Sản phẩm</span>
</button>
</div>
</section>
<section className="mb-8">
<div className="flex items-center justify-between mb-4">
<h3 className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-70">Trung tâm bảo hành</h3>
<button className="text-white text-[10px] font-bold uppercase tracking-widest border-b border-white/40 pb-0.5" onClick={() => console.log('Clicked: Xem tất cả')}>Xem tất cả</button>
</div>
<div className="space-y-4">
<div className="relative p-6 rounded-[2rem] gold-border-line bg-gradient-to-br from-[#A3080C] to-[#800508] shadow-2xl">
<div className="absolute top-5 right-5 flex items-center gap-1.5 bg-gold-metallic/30 border border-gold-metallic/40 px-3 py-1 rounded-full backdrop-blur-md">
<span className="gold-text-gradient text-[9px] font-black uppercase tracking-widest">GẦN NHẤT</span>
</div>
<div className="flex flex-col gap-1 pr-14">
<p className="font-extrabold text-white text-lg tracking-tight">Di Động Việt - Trần Hưng Đạo</p>
<p className="text-[11px] text-white/70 font-medium">79 Trần Hưng Đạo, Quận 1, TP.HCM</p>
<div className="flex items-center gap-2 mt-4 text-gold-light/90">
<span className="material-symbols-outlined text-sm">directions_walk</span>
<span className="text-[11px] font-extrabold tracking-widest">0.8 KM</span>
</div>
</div>
</div>
<div className="glass-card p-6 rounded-[2rem] opacity-50 border-white/10">
<div className="flex flex-col gap-1">
<p className="font-bold text-white text-lg tracking-tight">Di Động Việt - Lê Lợi</p>
<p className="text-[11px] text-white/60 font-medium">121 Lê Lợi, Quận 1, TP.HCM</p>
</div>
</div>
</div>
</section>
<section className="mb-10">
<h3 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 opacity-70">Thời gian hẹn</h3>
<div className="flex gap-4 overflow-x-auto pb-6 custom-scrollbar px-1">
<button className="flex flex-col items-center justify-center min-w-[76px] h-24 rounded-[2rem] bg-white text-[#D71921] shadow-[0_15px_30px_rgba(0,0,0,0.3)] ring-4 ring-white/20 transition-all" onClick={() => console.log('Clicked: Thứ 2 12 TH05')}>
<span className="text-[9px] font-black opacity-60 uppercase mb-1">Thứ 2</span>
<span className="text-2xl font-black">12</span>
<span className="text-[9px] font-black uppercase mt-1">TH05</span>
</button>
<button className="flex flex-col items-center justify-center min-w-[76px] h-24 rounded-[2rem] glass-card text-white/80 border-white/10" onClick={() => console.log('Clicked: Thứ 3 13 TH05')}>
<span className="text-[9px] font-bold opacity-40 uppercase mb-1">Thứ 3</span>
<span className="text-2xl font-bold">13</span>
<span className="text-[9px] font-bold opacity-40 uppercase mt-1">TH05</span>
</button>
<button className="flex flex-col items-center justify-center min-w-[76px] h-24 rounded-[2rem] glass-card text-white/80 border-white/10" onClick={() => console.log('Clicked: Thứ 4 14 TH05')}>
<span className="text-[9px] font-bold opacity-40 uppercase mb-1">Thứ 4</span>
<span className="text-2xl font-bold">14</span>
<span className="text-[9px] font-bold opacity-40 uppercase mt-1">TH05</span>
</button>
<button className="flex flex-col items-center justify-center min-w-[76px] h-24 rounded-[2rem] glass-card text-white/80 border-white/10" onClick={() => console.log('Clicked: Thứ 5 15 TH05')}>
<span className="text-[9px] font-bold opacity-40 uppercase mb-1">Thứ 5</span>
<span className="text-2xl font-bold">15</span>
<span className="text-[9px] font-bold opacity-40 uppercase mt-1">TH05</span>
</button>
</div>
<div className="grid grid-cols-3 gap-3">
<button className="py-4 rounded-2xl glass-card text-[11px] font-bold tracking-widest text-white/50 border-white/5" onClick={() => console.log('Clicked: 08:00')}>08:00</button>
<button className="py-4 rounded-2xl bg-white text-[#D71921] text-[11px] font-black tracking-widest shadow-xl ring-2 ring-white/10" onClick={() => console.log('Clicked: 09:30')}>09:30</button>
<button className="py-4 rounded-2xl glass-card text-[11px] font-bold tracking-widest text-white/50 border-white/5" onClick={() => console.log('Clicked: 11:00')}>11:00</button>
<button className="py-4 rounded-2xl glass-card text-[11px] font-bold tracking-widest text-white/50 border-white/5" onClick={() => console.log('Clicked: 14:00')}>14:00</button>
<button className="py-4 rounded-2xl glass-card text-[11px] font-bold tracking-widest text-white/50 border-white/5" onClick={() => console.log('Clicked: 15:30')}>15:30</button>
<button className="py-4 rounded-2xl glass-card text-[11px] font-bold tracking-widest text-white/20 border-transparent cursor-not-allowed" onClick={() => console.log('Clicked: 17:00')}>17:00</button>
</div>
</section>
<div className="space-y-6">
<button className="w-full bg-white text-[#D71921] font-extrabold text-base py-5 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.4)] active:scale-[0.98] transition-transform uppercase tracking-tighter" onClick={() => router.push("/tien-do-bao-hanh")}>
                Xác nhận đặt lịch
            </button>
<div className="flex justify-center mb-8">
<button className="text-white text-[10px] font-extrabold tracking-[0.2em] uppercase border-b border-white pb-1.5 opacity-90" onClick={() => router.push('/chinh-sach-bao-duong')}>
                    XEM CHÍNH SÁCH BẢO DƯỠNG
                </button>
</div>
</div>
</main>
<div className="h-6"></div>

    </>
  );
}
