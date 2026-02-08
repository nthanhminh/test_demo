'use client';

import { useRouter } from 'next/navigation';

export default function DangNhapNhanhPage() {
  const router = useRouter();

  return (
    <>
      <style jsx global>{`

        @layer utilities {
            .bg-diagonal-gradient {
                background: linear-gradient(135deg, #D71921 0%, #A3080C 100%);
            }
            .sparkle {
                position: absolute;
                background: white;
                border-radius: 50%;
                opacity: 0.8;
                filter: blur(0.3px);
                box-shadow: 0 0 12px 2px rgba(255, 255, 255, 0.6);
            }
            .light-streak {
                position: absolute;
                background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
                transform: rotate(-45deg);
                pointer-events: none;
            }
            .glow-card-google {
                box-shadow: 0 0 30px rgba(255, 255, 255, 0.3);
            }
            .glow-card-facebook {
                box-shadow: 0 0 30px rgba(24, 119, 242, 0.4);
            }
            .glass-panel {
                background: rgba(255, 255, 255, 0.1);
                backdrop-filter: blur(10px);
                border: 1px solid rgba(255, 255, 255, 0.2);
            }
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="fixed top-0 left-0 w-full h-12 flex items-center justify-between px-8 z-50">
<div className="text-white font-semibold text-sm">9:41</div>
<div className="flex items-center gap-1.5 text-white">
<span className="material-symbols-outlined text-[18px]">signal_cellular_4_bar</span>
<span className="material-symbols-outlined text-[18px]">wifi</span>
<span className="material-symbols-outlined text-[20px]">battery_full</span>
</div>
</div>
<div className="absolute inset-0 overflow-hidden pointer-events-none">
<div className="light-streak w-[200%] h-[1px] top-[20%] -left-1/2"></div>
<div className="light-streak w-[200%] h-[1px] top-[50%] -left-1/2"></div>
<div className="light-streak w-[200%] h-[1px] top-[80%] -left-1/2"></div>
<div className="sparkle w-1 h-1 top-[15%] left-[20%]"></div>
<div className="sparkle w-2 h-2 top-[10%] right-[15%]"></div>
<div className="sparkle w-1.5 h-1.5 top-[35%] left-[10%]"></div>
<div className="sparkle w-1 h-1 top-[60%] right-[25%]"></div>
<div className="sparkle w-2.5 h-2.5 bottom-[25%] left-[15%]"></div>
<div className="sparkle w-1.5 h-1.5 bottom-[10%] right-[10%]"></div>
<div className="sparkle w-1 h-1 top-[45%] right-[40%]"></div>
</div>
<div className="relative flex flex-col h-full w-full px-8 pt-24 pb-12 justify-between">
<div className="flex flex-col items-center">
<div className="mb-4">
<span className="material-symbols-outlined text-white text-[80px] font-light drop-shadow-lg">loyalty</span>
</div>
<h1 className="text-3xl font-extrabold text-white text-center mb-2 tracking-tight">Đăng nhập nhanh</h1>
<p className="text-white/80 text-center text-sm">Chào mừng bạn trở lại với Di Động Việt</p>
</div>
<div className="flex flex-col gap-6 items-center">
<div className="grid grid-cols-2 gap-6 w-full max-w-xs">
<div className="flex flex-col items-center gap-3">
<button className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center glow-card-google active:scale-95 transition-transform" onClick={() => console.log('Clicked: ')}>
<svg className="w-10 h-10" viewBox="0 0 24 24">
<path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
<path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
<path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
<path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
</svg>
</button>
<span className="text-white text-xs font-semibold uppercase tracking-wider">Google</span>
</div>
<div className="flex flex-col items-center gap-3">
<button className="w-20 h-20 bg-[#1877F2] rounded-3xl flex items-center justify-center glow-card-facebook active:scale-95 transition-transform" onClick={() => console.log('Clicked: ')}>
<svg className="w-10 h-10 fill-white" viewBox="0 0 24 24">
<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path>
</svg>
</button>
<span className="text-white text-xs font-semibold uppercase tracking-wider">Facebook</span>
</div>
</div>
<div className="flex items-center gap-4 w-full max-w-[280px]">
<div className="h-[1px] flex-1 bg-white/20"></div>
<span className="text-white/60 text-xs">Hoặc bằng Số điện thoại</span>
<div className="h-[1px] flex-1 bg-white/20"></div>
</div>
<button className="w-full max-w-xs h-14 rounded-2xl bg-white text-deep-red font-bold text-lg shadow-xl active:scale-98 transition-all flex items-center justify-center" onClick={() => router.push("/dang-ky-nhanh")}>
                Đăng ký nhanh
            </button>
<button className="text-white/70 text-sm font-medium border-b border-white/30 pb-0.5" onClick={() => console.log('Clicked: Đã có tài khoản? Đăng nhập')}>
                Đã có tài khoản? Đăng nhập
            </button>
</div>
<div className="text-center">
<p className="text-[10px] text-white/50 leading-relaxed px-4">
                Bằng cách tiếp tục, bạn đồng ý với <span className="text-white/80 underline">Điều khoản sử dụng</span> & <span className="text-white/80 underline">Chính sách bảo mật</span> của Di Động Việt.
            </p>
</div>
<div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-white/40 rounded-full"></div>
</div>
<div className="fixed top-[-10%] left-[-10%] w-[80%] h-[80%] bg-white/5 rounded-full blur-[120px] pointer-events-none"></div>
<div className="fixed bottom-[-5%] right-[-5%] w-[60%] h-[60%] bg-white/5 rounded-full blur-[100px] pointer-events-none"></div>

    </>
  );
}
