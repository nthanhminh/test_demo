'use client';
import { useRouter } from 'next/navigation';

export default function NhacNhoBaoDuongPage() {
  const router = useRouter();
  return (
    <>
      <style jsx global>{`

        @layer base {
            body {
                @apply font-display text-white min-h-screen selection:bg-white/30 overflow-x-hidden;
                background: linear-gradient(180deg, #A3080C 0%, #D71921 100%);
                position: relative;
            }body::before {
                content: "";
                position: fixed;
                inset: 0;
                background-image: url("https://www.transparenttextures.com/patterns/carbon-fibre.png");
                opacity: 0.15;
                pointer-events: none;
                z-index: 1;
            }body::after {
                content: "";
                position: fixed;
                inset: 0;
                background-image: 
                    radial-gradient(circle at 20% 30%, rgba(255,255,255,0.15) 1px, transparent 1px),
                    radial-gradient(circle at 80% 70%, rgba(255,255,255,0.1) 1px, transparent 1px),
                    radial-gradient(circle at 40% 80%, rgba(255,255,255,0.12) 1.5px, transparent 1.5px),
                    radial-gradient(circle at 70% 20%, rgba(255,255,255,0.08) 1px, transparent 1px);
                background-size: 100px 100px, 150px 150px, 200px 200px, 120px 120px;
                pointer-events: none;
                z-index: 2;
            }
        }
        .glass-card {
            @apply bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl;
        }
        .luxury-card {
            @apply glass-card relative overflow-hidden;
            box-shadow: inset 0 0 20px rgba(255, 215, 0, 0.15), 0 10px 30px rgba(0,0,0,0.3);
        }.luxury-card::before {
            content: "";
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: linear-gradient(45deg, transparent 45%, rgba(255,255,255,0.1) 50%, transparent 55%);
            transform: rotate(-20deg);
            pointer-events: none;
        }
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .step-line {
            width: 2px;
            @apply absolute left-[15px] top-8 bottom-0;
        }
    

        body {
            min-height: 100dvh;
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<nav className="sticky top-0 z-50 p-4">
<div className="max-w-md mx-auto flex items-center justify-between w-full">
<div className="flex size-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 cursor-pointer" onClick={() => router.back()}><span className="material-symbols-outlined text-white text-xl">arrow_back_ios_new</span>
</div>
<h2 className="text-xl font-extrabold tracking-tight text-white flex-1 text-center pr-10">TRẠNG THÁI LỊCH HẸN</h2>
</div>
</nav>
<main className="flex-1 max-w-md mx-auto w-full px-4 pb-12 relative z-10">
<div className="mt-2 mb-6">
<div className="luxury-card rounded-[2rem]">
<div className="w-full aspect-[16/8] bg-cover bg-center relative" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBBqxGgUpOP8zClI9KQooq_u_OpogtVQpyQKKIZ_oI_VhlUijST-7iXM0oH0_wNVE3-Bkr2uLPzJ2oe9bWDM2pfeAAY2PQEs2vhmnR6B13A_WpwGzMw5HuZyxY1BjPLyFq9McxedM1X-yXjX_FPys6lcR1ouHSz8Jpz2MxEKVKF2YJxYhJpo9JSIJJQB8Zo62YpFedR4_NbMKGAx4FhNz3udJFh5z9iTr_ed1VaIyjgdAr8Q-5H8TGBOCyfbHIvD-PPcoiylx0hrkwc")' }}>
<div className="absolute inset-0 bg-gradient-to-t from-[#A3080C]/80 to-transparent"></div>
</div>
<div className="p-6 relative">
<div className="flex items-center gap-2 mb-3">
<span className="bg-emerald-green text-[10px] font-black px-3 py-1 rounded-full text-white uppercase tracking-widest shadow-lg shadow-emerald-green/20">ƯU ĐÃI ĐẶC BIỆT</span>
</div>
<h3 className="text-2xl font-extrabold text-white leading-tight mb-2 uppercase italic tracking-tighter">Nhắc nhở bảo trì</h3>
<p className="text-white/90 text-sm font-semibold leading-relaxed">
                        Xe của bạn đã đến mốc <span className="text-vibrant-yellow font-extrabold underline decoration-2">5000km</span>. Đặt lịch ngay để nhận <span className="text-luxury-gold font-extrabold text-lg drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]">+500 điểm</span> vào ví!
                    </p>
<button className="mt-5 w-full h-14 bg-white text-polarize-red-top font-black rounded-2xl flex items-center justify-center gap-2 shadow-xl active:scale-95 transition-all uppercase tracking-tighter border-b-4 border-gray-200" onClick={() => console.log('Clicked: Đặt lịch ngay bolt')}>
                        Đặt lịch ngay <span className="material-symbols-outlined">bolt</span>
</button>
</div>
</div>
</div>
<div className="mb-4 flex justify-between items-end px-2">
<div>
<h4 className="text-white text-lg font-black uppercase tracking-tight">Chi tiết tiến độ</h4>
<p className="text-white/70 text-xs font-bold tracking-widest uppercase">Mã đơn: #DV-992834</p>
</div>
<span className="material-symbols-outlined text-white/40 text-2xl">info</span>
</div>
<div className="glass-card rounded-3xl p-6 mb-8 border-white/10">
<div className="flex flex-col gap-0 relative">
<div className="relative flex gap-4 pb-10">
<div className="step-line bg-emerald-green"></div>
<div className="relative z-10 size-8 flex items-center justify-center rounded-full bg-emerald-green text-white shadow-[0_0_15px_rgba(16,185,129,0.5)]">
<span className="material-symbols-outlined text-lg">check_circle</span>
</div>
<div className="flex flex-col">
<p className="text-emerald-green font-black text-lg leading-none uppercase">Đã đặt lịch</p>
<p className="text-white/60 text-xs font-bold mt-1">10:00 - 22/10/2023</p>
</div>
</div>
<div className="relative flex gap-4 pb-10">
<div className="step-line bg-emerald-green"></div>
<div className="relative z-10 size-8 flex items-center justify-center rounded-full bg-emerald-green text-white shadow-[0_0_15px_rgba(16,185,129,0.5)]">
<span className="material-symbols-outlined text-lg">storefront</span>
</div>
<div className="flex flex-col">
<p className="text-emerald-green font-black text-lg leading-none uppercase">Đã xác nhận</p>
<p className="text-white/60 text-xs font-bold mt-1">10:30 - 22/10/2023</p>
</div>
</div>
<div className="relative flex gap-4 pb-10">
<div className="step-line bg-white/10"></div>
<div className="relative z-10 size-10 -ml-1 flex items-center justify-center rounded-full bg-vibrant-yellow text-polarize-red-top shadow-[0_0_20px_rgba(250,204,21,0.8)] border-2 border-white/20">
<span className="material-symbols-outlined text-2xl">build</span>
</div>
<div className="flex flex-col pt-1">
<p className="text-vibrant-yellow font-black text-xl leading-none italic uppercase drop-shadow-[0_0_8px_rgba(250,204,21,0.4)]">Đang thực hiện</p>
<div className="flex items-center gap-2 mt-2">
<p className="text-white text-xs font-bold">Bắt đầu: 14:30 - 22/10/2023</p>
</div>
</div>
</div>
<div className="relative flex gap-4">
<div className="relative z-10 size-8 flex items-center justify-center rounded-full bg-white/5 text-white/30 border border-white/10">
<span className="material-symbols-outlined text-lg">fact_check</span>
</div>
<div className="flex flex-col">
<p className="text-white/30 font-black text-lg leading-none uppercase">Hoàn thành</p>
<p className="text-white/20 text-xs font-bold mt-1 italic uppercase">Dự kiến: 16:00</p>
</div>
</div>
</div>
</div>
<div className="glass-card rounded-2xl p-4 flex items-center justify-between mb-8 border-white/10">
<div className="flex items-center gap-3">
<div className="size-10 rounded-full overflow-hidden border-2 border-luxury-gold/30">
<img alt="Technician" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0tnV4ARtcFdPyVymDxvrc-rlI6YGBSy0L86bGPiY7W3zj4zi-oJuMX9_4_HdphXfsknyIS5t-cdvuuhLVH1cWuxuehXXcttDcRRt_BwsbtyeTcX_5EQEtpiBMzuRwlCuza9a2XgXFgSSyDt7ksHq5w0uk98aHPPRaj5Aq6tG0j9u4GdmaMnDztGO4h-Tnp_lM-TZ98W_zTydhb7sGh478Kwug8kSsntx6WPJg0nmOr553uVlFNebpWZUlPA6uTFGVwkUX-1nvIe4O" />
</div>
<div>
<p className="text-[10px] font-black text-white/60 uppercase tracking-widest">Kỹ thuật viên</p>
<p className="text-white font-bold">Trần Văn Hoàng</p>
</div>
</div>
<div className="flex gap-2">
<div className="size-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-vibrant-yellow">
<span className="material-symbols-outlined text-xl">call</span>
</div>
<div className="size-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white">
<span className="material-symbols-outlined text-xl">chat</span>
</div>
</div>
</div>
<div className="text-center mt-4">
<button className="text-white text-sm font-extrabold uppercase tracking-widest underline decoration-white/40 underline-offset-8 active:opacity-60 transition-opacity" onClick={() => router.push('/chinh-sach-bao-duong')}>
                XEM CHÍNH SÁCH BẢO DƯỠNG
            </button>
</div>
</main>

    </>
  );
}
