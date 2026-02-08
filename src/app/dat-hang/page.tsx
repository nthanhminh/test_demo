'use client';

import { useRouter } from 'next/navigation';

export default function DatHangPage() {
  const router = useRouter();

  return (
    <>
      <style jsx global>{`

        :root {
            --vibrant-red-start: #A3080C;
            --vibrant-red-end: #D71921;
            --luxury-gold: #FFD700;
        }
        @layer base {
            body {
                font-family: "Inter", sans-serif;
                -webkit-tap-highlight-color: transparent;
            }
        }
        @layer components {
            .polarize-bg {
                background: linear-gradient(to bottom, var(--vibrant-red-start) 0%, var(--vibrant-red-end) 100%);
            }
            .glassmorphism {
                background: rgba(255, 255, 255, 0.12);
                backdrop-filter: blur(25px);
                -webkit-backdrop-filter: blur(25px);
                border: 1px solid rgba(255, 255, 255, 0.25);
            }
            .deep-shadow {
                box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.3);
            }
            .ambient-light-glow {
                position: absolute;
                width: 500px;
                height: 500px;
                background: radial-gradient(circle, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0) 70%);
                filter: blur(60px);
                z-index: -1;
                pointer-events: none;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
            }
            .grain {
                position: absolute;
                inset: 0;
                background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
                opacity: 0.04;
                pointer-events: none;
                mix-blend-mode: overlay;
            }
            .dust-particle {
                position: absolute;
                background: white;
                border-radius: 50%;
                opacity: 0.2;
                pointer-events: none;
                box-shadow: 0 0 4px white;
            }
            .voucher-gradient {
                background: linear-gradient(135deg, #FF4D55 0%, #FF007A 100%);
                border: 1px solid rgba(255, 215, 0, 0.5);
                box-shadow: 0 0 15px rgba(255, 215, 0, 0.2);
            }
        }
    

        body {
            min-height: max(884px, 100dvh);
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="relative min-h-screen flex flex-col max-w-md mx-auto overflow-hidden">
<div className="grain"></div>
<div className="ambient-light-glow"></div>
<div className="dust-particle w-1 h-1 top-[15%] left-[20%]"></div>
<div className="dust-particle w-0.5 h-0.5 top-[35%] right-[15%]"></div>
<div className="dust-particle w-1.5 h-1.5 bottom-[40%] left-[30%]"></div>
<div className="dust-particle w-0.5 h-0.5 bottom-[15%] right-[25%]"></div>
<div className="dust-particle w-1 h-1 top-[60%] left-[10%]"></div>
<header className="relative z-10 px-6 pt-14 pb-4 flex items-center justify-between">
<button className="w-10 h-10 flex items-center justify-center rounded-full glassmorphism" onClick={() => router.back()}>
<span className="material-symbols-outlined text-white text-xl">arrow_back_ios_new</span>
</button>
<h1 className="text-base font-extrabold tracking-widest text-white uppercase">Xác nhận Đặt hàng</h1>
<div className="w-10"></div>
</header>
<main className="relative z-10 flex-1 px-6 overflow-y-auto pb-32">
<section className="mt-4 mb-6">
<div className="glassmorphism p-5 rounded-[2rem] deep-shadow">
<div className="flex items-center justify-between mb-3">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-white/70 text-sm">location_on</span>
<p className="text-[11px] font-black uppercase tracking-widest text-white/70">Địa chỉ nhận hàng</p>
</div>
<span className="material-symbols-outlined text-white/50 text-lg">chevron_right</span>
</div>
<p className="font-bold text-base mb-1">Trần Minh Anh</p>
<p className="text-white/80 text-sm leading-relaxed">79 Trần Quang Khải, Phường Tân Định, Quận 1, TP. Hồ Chí Minh</p>
</div>
</section>
<section className="mb-6">
<div className="glassmorphism p-5 rounded-[2rem] deep-shadow flex gap-4">
<div className="w-24 h-24 bg-white/10 rounded-2xl overflow-hidden flex items-center justify-center border border-white/10">
<img alt="iPhone 15 Pro Max Bạc" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuANaYRb1B29W4652kpkFmI72W8cgh3_1qo7HDZSLqEuCVBkWnaUw5jepR9BfQZao8dSKYIXnG0ofWXLWk2c8moEuUqv6fGuws-iyHyAL9EpaJJL3kVYRA4oXnA0iFAX_tlWv8lINEKIs9rlZ_7LrHY9Sv0R4d2NlcH5tJENJEgCE9DL08l2NoZ8OreXUL9O-kU6JghpVVwYiYOI0O5ja6C4crzZJIDxKc6CB1cHcdzB8SwDnPtslBMR--P7ZDJMDD45d9LlhhsBrcrG" />
</div>
<div className="flex-1 flex flex-col justify-between py-1">
<div>
<h3 className="font-bold text-white text-base leading-tight">iPhone 15 Pro Max 256GB</h3>
<p className="text-[11px] text-white/60 font-medium">Màu sắc: Bạc (Silver)</p>
</div>
<p className="text-xl font-black text-white">31.490.000đ</p>
</div>
</div>
</section>
<section className="mb-6">
<p className="text-[11px] font-black text-white/70 uppercase tracking-[0.2em] px-2 mb-3">Voucher của bạn</p>
<div className="voucher-gradient p-4 rounded-2xl flex items-center justify-between deep-shadow relative overflow-hidden">
<div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none"></div>
<div className="flex items-center gap-4 relative z-10">
<div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
<span className="material-symbols-outlined text-white">confirmation_number</span>
</div>
<div>
<h3 className="font-bold text-white text-sm">Ưu đãi dành riêng cho bạn</h3>
<p className="text-[10px] text-white/80 font-medium uppercase tracking-wider">Giảm thêm 500.000đ</p>
</div>
</div>
<div className="w-6 h-6 rounded-full bg-white flex items-center justify-center relative z-10">
<span className="material-symbols-outlined text-[#FF007A] text-sm font-bold">check</span>
</div>
</div>
</section>
<section className="space-y-3 px-2">
<div className="flex justify-between items-center text-sm">
<span className="text-white/70">Tạm tính</span>
<span className="font-semibold">31.490.000đ</span>
</div>
<div className="flex justify-between items-center text-sm">
<span className="text-white/70">Phí vận chuyển</span>
<span className="font-semibold">Miễn phí</span>
</div>
<div className="flex justify-between items-center text-sm">
<span className="text-white/70">Giảm giá voucher</span>
<span className="font-semibold text-yellow-300">-500.000đ</span>
</div>
<div className="pt-3 border-t border-white/10 flex justify-between items-center">
<span className="text-base font-bold">Tổng thanh toán</span>
<span className="text-2xl font-black">30.990.000đ</span>
</div>
</section>
</main>
<div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-6 z-20">
<div className="absolute inset-0 bg-gradient-to-t from-[var(--vibrant-red-end)] via-[var(--vibrant-red-end)]/80 to-transparent -z-10 h-32 -top-12"></div>
<button className="w-full bg-white text-[#D71921] h-16 rounded-[2rem] font-black text-lg shadow-[0_20px_40px_rgba(0,0,0,0.3)] active:scale-[0.97] transition-all flex items-center justify-center gap-3 uppercase tracking-wider" onClick={() => router.push("/chon-phuong-thuc-thanh-toan")}>
                ĐẶT HÀNG NGAY
            </button>
<div className="mt-4 flex justify-center gap-2 items-center">
<span className="material-symbols-outlined text-[14px] text-white/50">security</span>
<p className="text-[10px] text-white/50 uppercase tracking-[0.2em] font-black">An tâm mua sắm 100%</p>
</div>
</div>
</div>

    </>
  );
}
