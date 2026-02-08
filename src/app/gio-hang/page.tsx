'use client';

import { useRouter } from 'next/navigation';

export default function GioHangPage() {
  const router = useRouter();

  return (
    <>
      <style jsx global>{`

        @layer utilities {
            .bg-polarize-gradient {
                background: linear-gradient(160deg, #A3080C 0%, #D71921 50%, #A3080C 100%);
            }
            .glass-card {
                background: rgba(255, 255, 255, 0.12);
                backdrop-filter: blur(25px);
                border: 1px solid rgba(255, 255, 255, 0.2);
                box-shadow: 0 12px 40px 0 rgba(0, 0, 0, 0.2);
            }
            .glass-footer {
                background: rgba(163, 8, 12, 0.85);
                backdrop-filter: blur(30px);
                border-top: 1px solid rgba(255, 255, 255, 0.15);
            }
            .pill-counter {
                @apply flex items-center bg-white/20 rounded-full px-1 py-1 border border-white/20;
            }
            .custom-checkbox {
                @apply appearance-none w-6 h-6 rounded-full border-2 border-white/50 checked:bg-white checked:border-white relative transition-all duration-300 cursor-pointer shrink-0;
            }
            .custom-checkbox:checked::after {
                content: 'check';
                font-family: 'Material Symbols Outlined';
                @apply absolute inset-0 text-[#D71921] text-[18px] flex items-center justify-center font-bold;
            }
            .sparkle {
                position: fixed;
                background: white;
                border-radius: 50%;
                pointer-events: none;
                z-index: 4;
                box-shadow: 0 0 10px 2px rgba(255, 255, 255, 0.6);
            }
        }
    

        body {
            min-height: 100dvh;
            -webkit-tap-highlight-color: transparent;
            overflow-x: hidden;
            background-attachment: fixed;
        }
        .soft-bloom {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 100%;
            height: 100%;
            background: radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 60%);
            pointer-events: none;
            z-index: 2;
        }
        .grain {
            position: fixed;
            inset: 0;
            background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuDVZ6o2NqZGsFejVYTt1LrX_gdwydKKL7yvhL1jzi3s4xvF6DIhFZrsBM0vPabxSiYXExvnWesULzDmoHLiURju94Cfs08NuKRN9es2JRfG7a3StHxQ7NWivT-CjECEYNNZtxTX_h1XnCqUauZl7WTiGKalivh9ShQkOE8Q0ZzwfYKKRDvUlN5lxfQFVUfgCQ9Na9tlKINNzUL7e4g5Ft_RF3JNQylNU6D-hW_wBTnow2wHOZXpvIYN2G-b9BIdcfpOyApZa-GcK3x6);
            pointer-events: none;
            z-index: 3;
            opacity: 0.25;
            mix-blend-mode: overlay;
        }
        .text-pure-white {
            color: #FFFFFF !important;
            text-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="grain"></div>
<div className="soft-bloom"></div>
<div className="sparkle w-1 h-1 top-[15%] left-[20%] opacity-80"></div>
<div className="sparkle w-1.5 h-1.5 top-[45%] left-[85%] opacity-60"></div>
<div className="sparkle w-1 h-1 top-[75%] left-[10%] opacity-40"></div>
<div className="sparkle w-2 h-2 top-[30%] left-[60%] opacity-70"></div>
<div className="sparkle w-1 h-1 top-[85%] left-[50%] opacity-50"></div>
<div className="fixed inset-0 pointer-events-none z-[1]">
<div className="absolute w-1 h-1 bg-white/30 rounded-full top-[10%] left-[30%]"></div>
<div className="absolute w-1 h-1 bg-white/20 rounded-full top-[50%] left-[70%]"></div>
<div className="absolute w-0.5 h-0.5 bg-white/40 rounded-full top-[80%] left-[20%]"></div>
</div>
<div className="fixed top-0 left-0 w-full h-11 flex items-center justify-between px-8 z-[110]">
<div className="text-white font-semibold text-sm">9:41</div>
<div className="flex items-center gap-1.5">
<span className="material-symbols-outlined text-[16px]">signal_cellular_4_bar</span>
<span className="material-symbols-outlined text-[16px]">wifi</span>
<span className="material-symbols-outlined text-[18px]">battery_full</span>
</div>
</div>
<header className="fixed top-11 left-0 w-full h-16 flex items-center justify-between px-4 z-[100] bg-transparent">
<div className="flex items-center gap-3">
<button className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md" onClick={() => router.back()}>
<span className="material-symbols-outlined text-white text-xl">arrow_back_ios_new</span>
</button>
<h1 className="text-lg font-bold text-pure-white">Giỏ hàng</h1>
</div>
<div className="flex items-center gap-2">
<span className="text-sm font-medium text-white/80">Sửa</span>
<button className="w-10 h-10 flex items-center justify-center" onClick={() => console.log('Clicked: more_horiz')}>
<span className="material-symbols-outlined text-white">more_horiz</span>
</button>
</div>
</header>
<main className="pt-28 pb-64 px-4 relative z-20 max-w-md mx-auto">
<div className="flex items-center justify-between mb-6 px-2">
<label className="flex items-center gap-3 cursor-pointer">
<input defaultChecked className="custom-checkbox" type="checkbox" />
<span className="text-[15px] font-bold text-pure-white">Chọn tất cả (4)</span>
</label>
<button className="text-xs font-medium text-white/70 hover:text-white transition-colors" onClick={() => console.log('Clicked: Xóa mục đã chọn')}>Xóa mục đã chọn</button>
</div>
<div className="space-y-4">
<div className="glass-card rounded-[24px] p-4 flex gap-4 items-center">
<input defaultChecked className="custom-checkbox" type="checkbox" />
<div className="w-24 h-24 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 relative overflow-hidden group">
<img alt="iPhone 15 Pro Max Silver" className="w-20 h-20 object-contain drop-shadow-2xl relative z-10" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCH1Nws-kgsbffULsL0O_KpOk58mAUhCnbRJfF8J-sabfdeJFyr_TfBN_oovhFHLioXOLJ6jHSamaal5_oid_7Lvpvdhy2fsWb-wQ4--mhXAfOnjaHZyhobAxb_oHGZULOOQwl4hEb6QVyeiS8YdY2NxntPm6sdG2lSOODC2b9WIVTDcbHnAwCCroM79GWHLbPbsBzUBRJOilEqH1-b1SIbBTj0V5FmZnT7Eslw_K0w13e9I7b1s2zuGxRp99qe5Qz6ePofASM4oIfg" />
</div>
<div className="flex-1 flex flex-col justify-between h-24">
<div>
<h3 className="font-bold text-[14px] leading-tight text-pure-white">iPhone 15 Pro Max Silver</h3>
<p className="text-[11px] text-white/70 mt-1 uppercase tracking-wider">256GB • Silver • VN/A</p>
</div>
<div className="flex items-end justify-between">
<span className="text-lg font-extrabold text-pure-white">34.990.000đ</span>
<div className="pill-counter">
<button className="w-7 h-7 flex items-center justify-center text-white/60" onClick={() => console.log('Clicked: remove')}><span className="material-symbols-outlined text-[16px]">remove</span></button>
<span className="text-xs font-bold w-6 text-center text-pure-white">1</span>
<button className="w-7 h-7 flex items-center justify-center text-white" onClick={() => console.log('Clicked: add')}><span className="material-symbols-outlined text-[16px]">add</span></button>
</div>
</div>
</div>
</div>
<div className="glass-card rounded-[24px] p-4 flex gap-4 items-center">
<input defaultChecked className="custom-checkbox" type="checkbox" />
<div className="w-24 h-24 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
<img alt="AirPods Pro" className="w-18 h-18 object-contain drop-shadow-xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFnu-Y8fOA5xDMY1Vz8qQVf19Ge5g4YIS4jvAk26FspbjUGO9feNqjhqNAbNABj5sEE71o5Zx5iDFnIfhD-AFk3TXufeAAh17SevaK9kharw_1T9FGVyXiN_-y7DV9zYtXi1cgUynVVIqqBvyWCZ66LJXbyTOaiELdpwaViVkxY8IoaR86aCzqWAVy2NgOZKPTFridcQ95l4YdxPuoLVT26a7eJU6Ax6ljtmIYoq9i-kKoqhOAWhbwM__Zw905XqC91qKYzYB1zTXi" />
</div>
<div className="flex-1 flex flex-col justify-between h-24">
<div>
<h3 className="font-bold text-[14px] leading-tight text-pure-white">Apple AirPods Pro (Gen 2)</h3>
<p className="text-[11px] text-white/70 mt-1 uppercase tracking-wider">USB-C • Active Noise Cancelling</p>
</div>
<div className="flex items-end justify-between">
<span className="text-lg font-extrabold text-pure-white">5.990.000đ</span>
<div className="pill-counter">
<button className="w-7 h-7 flex items-center justify-center text-white/60" onClick={() => console.log('Clicked: remove')}><span className="material-symbols-outlined text-[16px]">remove</span></button>
<span className="text-xs font-bold w-6 text-center text-pure-white">1</span>
<button className="w-7 h-7 flex items-center justify-center text-white" onClick={() => console.log('Clicked: add')}><span className="material-symbols-outlined text-[16px]">add</span></button>
</div>
</div>
</div>
</div>
<div className="glass-card rounded-[24px] p-4 flex gap-4 items-center">
<input defaultChecked className="custom-checkbox" type="checkbox" />
<div className="w-24 h-24 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
<img alt="Samsung S24 Ultra" className="w-20 h-20 object-contain drop-shadow-xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCH1Nws-kgsbffULsL0O_KpOk58mAUhCnbRJfF8J-sabfdeJFyr_TfBN_oovhFHLioXOLJ6jHSamaal5_oid_7Lvpvdhy2fsWb-wQ4--mhXAfOnjaHZyhobAxb_oHGZULOOQwl4hEb6QVyeiS8YdY2NxntPm6sdG2lSOODC2b9WIVTDcbHnAwCCroM79GWHLbPbsBzUBRJOilEqH1-b1SIbBTj0V5FmZnT7Eslw_K0w13e9I7b1s2zuGxRp99qe5Qz6ePofASM4oIfg" />
</div>
<div className="flex-1 flex flex-col justify-between h-24">
<div>
<h3 className="font-bold text-[14px] leading-tight text-pure-white">Samsung Galaxy S24 Ultra</h3>
<p className="text-[11px] text-white/70 mt-1 uppercase tracking-wider">Titanium Black • 512GB</p>
</div>
<div className="flex items-end justify-between">
<span className="text-lg font-extrabold text-pure-white">29.990.000đ</span>
<div className="pill-counter">
<button className="w-7 h-7 flex items-center justify-center text-white/60" onClick={() => console.log('Clicked: remove')}><span className="material-symbols-outlined text-[16px]">remove</span></button>
<span className="text-xs font-bold w-6 text-center text-pure-white">1</span>
<button className="w-7 h-7 flex items-center justify-center text-white" onClick={() => console.log('Clicked: add')}><span className="material-symbols-outlined text-[16px]">add</span></button>
</div>
</div>
</div>
</div>
<div className="glass-card rounded-[24px] p-4 flex gap-4 items-center">
<input defaultChecked className="custom-checkbox" type="checkbox" />
<div className="w-24 h-24 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
<img alt="Apple Watch Series 9" className="w-18 h-18 object-contain drop-shadow-xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFnu-Y8fOA5xDMY1Vz8qQVf19Ge5g4YIS4jvAk26FspbjUGO9feNqjhqNAbNABj5sEE71o5Zx5iDFnIfhD-AFk3TXufeAAh17SevaK9kharw_1T9FGVyXiN_-y7DV9zYtXi1cgUynVVIqqBvyWCZ66LJXbyTOaiELdpwaViVkxY8IoaR86aCzqWAVy2NgOZKPTFridcQ95l4YdxPuoLVT26a7eJU6Ax6ljtmIYoq9i-kKoqhOAWhbwM__Zw905XqC91qKYzYB1zTXi" />
</div>
<div className="flex-1 flex flex-col justify-between h-24">
<div>
<h3 className="font-bold text-[14px] leading-tight text-pure-white">Apple Watch Series 9 GPS</h3>
<p className="text-[11px] text-white/70 mt-1 uppercase tracking-wider">45mm • Starlight Aluminum</p>
</div>
<div className="flex items-end justify-between">
<div className="flex flex-col">
<span className="text-[10px] text-white/50 line-through">11.290.000đ</span>
<span className="text-lg font-extrabold text-pure-white">9.490.000đ</span>
</div>
<div className="pill-counter">
<button className="w-7 h-7 flex items-center justify-center text-white/60" onClick={() => console.log('Clicked: remove')}><span className="material-symbols-outlined text-[16px]">remove</span></button>
<span className="text-xs font-bold w-6 text-center text-pure-white">1</span>
<button className="w-7 h-7 flex items-center justify-center text-white" onClick={() => console.log('Clicked: add')}><span className="material-symbols-outlined text-[16px]">add</span></button>
</div>
</div>
</div>
</div>
</div>
<div className="mt-8 space-y-3">
<div className="glass-card rounded-2xl p-4 flex items-center justify-between cursor-pointer">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-white">confirmation_number</span>
<span className="text-[14px] font-bold text-pure-white">Voucher của Shop</span>
</div>
<div className="flex items-center gap-1">
<span className="text-[12px] text-white/80">Giảm đến 500k</span>
<span className="material-symbols-outlined text-white/60 text-sm">arrow_forward_ios</span>
</div>
</div>
<div className="glass-card rounded-2xl p-4 flex items-center justify-between cursor-pointer">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-white">local_activity</span>
<span className="text-[14px] font-bold text-pure-white">Mã khuyến mãi</span>
</div>
<div className="flex items-center gap-1">
<span className="text-[12px] text-white font-bold">2 mã khả dụng</span>
<span className="material-symbols-outlined text-white/60 text-sm">arrow_forward_ios</span>
</div>
</div>
<div className="glass-card rounded-2xl p-4 flex items-center justify-between">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-gold-dust">stars</span>
<div className="flex flex-col">
<span className="text-[14px] font-bold text-pure-white">Dùng điểm thưởng</span>
<span className="text-[10px] text-gold-dust">Đang có 2.500 điểm</span>
</div>
</div>
<div className="w-12 h-6 bg-white/30 rounded-full relative flex items-center px-1 cursor-pointer">
<div className="w-4 h-4 bg-white rounded-full ml-auto shadow-lg"></div>
</div>
</div>
</div>
</main>
<div className="fixed bottom-0 left-0 w-full z-[100]">
<div className="glass-footer px-4 pt-5 pb-5">
<div className="flex items-center justify-between mb-4">
<div className="flex flex-col">
<div className="flex items-baseline gap-1">
<span className="text-white/80 text-[10px] uppercase font-bold tracking-widest">Tổng tiền</span>
<span className="text-[11px] text-white font-bold">(Đã giảm 1.5M)</span>
</div>
<span className="text-2xl font-black text-pure-white tracking-tight">50.470.000đ</span>
<span className="text-[10px] text-gold-dust font-medium italic">Bạn đã tiết kiệm được 4.250.000đ</span>
</div>
<button className="bg-white text-[#A3080C] font-black text-[15px] px-8 py-4 rounded-2xl tracking-widest uppercase shadow-[0_0_20px_rgba(255,255,255,0.3)] active:scale-95 transition-all" onClick={() => router.push("/dat-hang")}>
                    THANH TOÁN
                </button>
</div>
</div>
<nav className="h-20 bg-[#A3080C]/90 backdrop-blur-md border-t border-white/10 flex items-center justify-around pb-6 px-2">
<a className="flex flex-col items-center gap-1 py-1 w-full opacity-60" href="#" onClick={(e) => { e.preventDefault(); router.push("/landing-page"); }} >
<span className="material-symbols-outlined text-[24px]">home</span>
<span className="text-[10px] font-bold uppercase tracking-tighter">Home</span>
</a>
<a className="flex flex-col items-center gap-1 py-1 w-full opacity-60" href="#" onClick={(e) => { e.preventDefault(); router.push("/uu-dai"); }} >
<span className="material-symbols-outlined text-[24px]">local_offer</span>
<span className="text-[10px] font-bold uppercase tracking-tighter">Ưu đãi</span>
</a>
<a className="flex flex-col items-center gap-1 py-1 w-full opacity-60" href="#" onClick={(e) => { e.preventDefault(); router.push("/qua-tich-luy"); }} >
<span className="material-symbols-outlined text-[24px]">redeem</span>
<span className="text-[10px] font-bold uppercase tracking-tighter">Quà</span>
</a>
<a className="flex flex-col items-center gap-1 py-1 w-full opacity-60" href="#" onClick={(e) => { e.preventDefault(); router.push("/tai-khoan"); }} >
<span className="material-symbols-outlined text-[24px]">person</span>
<span className="text-[10px] font-bold uppercase tracking-tighter">Tài khoản</span>
</a>
</nav>
<div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-white/20 rounded-full"></div>
</div>

    </>
  );
}
