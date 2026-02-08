'use client';
import { useRouter } from 'next/navigation';

export default function DangKyNhanhPage() {
    const router = useRouter();
    return (
        <>
            <style jsx global>{`

        @layer utilities {
            .bg-polarize-gradient {
                background: linear-gradient(135deg, #A3080C 0%, #D71921 100%);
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
            .glass-input {
                background: rgba(255, 255, 255, 0.15);
                backdrop-filter: blur(12px);
                border: 1px solid rgba(255, 255, 255, 0.25);
                box-shadow: 0 10px 30px -5px rgba(0, 0, 0, 0.3);
            }
        }
    

        body {
            min-height: 100dvh;
        }
        .grain-overlay {
            position: absolute;
            inset: 0;
            background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuBpfaJfEb1SWKqH7z-Vi11CC1pgsl4unV8MOwarTSw1URrnbLAQ6U4ybreMrH3uSOFBa9IFOcKXRRJIp2y85A5xlUzySs3OsshAdzG854H2qpcVDnC46mNeZUYBft_CATSdZVmRDisg6omdeJ37JPwExvB8yN1raWELJkakTI9ujUzjtilI7tCVlnGqLx8vXcFFnaV64fNCtOtx_x2KlOV1gfuXBvC6D8efUn8KO4wMcME1jO1aTda2PbpD9TOm1MDGomu73vV5y_pi);
            opacity: 0.05;
            pointer-events: none;
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

            <div className="grain-overlay"></div>
            <div className="fixed top-0 left-0 w-full h-12 flex items-center justify-between px-8 z-50">
                <div className="text-white font-semibold text-sm">9:41</div>
                <div className="flex items-center gap-1.5 text-white">
                    <span className="material-symbols-outlined text-[18px]">signal_cellular_4_bar</span>
                    <span className="material-symbols-outlined text-[18px]">wifi</span>
                    <span className="material-symbols-outlined text-[20px]">battery_full</span>
                </div>
            </div>
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="light-streak w-[200%] h-[1px] top-[15%] -left-1/2"></div>
                <div className="light-streak w-[200%] h-[1px] top-[45%] -left-1/2"></div>
                <div className="light-streak w-[200%] h-[1px] top-[75%] -left-1/2"></div>
                <div className="sparkle w-1 h-1 top-[12%] left-[25%]"></div>
                <div className="sparkle w-2 h-2 top-[8%] right-[20%]"></div>
                <div className="sparkle w-1.5 h-1.5 top-[30%] left-[15%]"></div>
                <div className="sparkle w-1 h-1 top-[55%] right-[30%]"></div>
                <div className="sparkle w-2.5 h-2.5 bottom-[35%] left-[20%]"></div>
                <div className="sparkle w-1.5 h-1.5 bottom-[20%] right-[15%]"></div>
                <div className="sparkle w-1 h-1 top-[40%] right-[45%]"></div>
            </div>
            <div className="relative flex flex-col h-full w-full px-8 pt-20 pb-12">
                <div className="flex flex-col items-center mb-10">
                    <div className="mb-4">
                        <span className="material-symbols-outlined text-white text-[72px] font-light drop-shadow-2xl">loyalty</span>
                    </div>
                    <h1 className="text-3xl font-extrabold text-white text-center mb-2 tracking-tight uppercase">Đăng ký nhanh</h1>
                    <p className="text-white/80 text-center text-sm font-medium">Tham gia Loyalty để nhận ngàn ưu đãi</p>
                </div>
                <div className="flex flex-col gap-5 w-full max-w-sm mx-auto">
                    <div className="space-y-4">
                        <div className="relative">
                            <input className="w-full h-16 glass-input rounded-[24px] px-6 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/40 border-none text-lg" placeholder="Họ và tên" type="text" />
                        </div>
                        <div className="relative">
                            <input className="w-full h-16 glass-input rounded-[24px] px-6 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/40 border-none text-lg" placeholder="Số điện thoại" type="tel" />
                        </div>
                    </div>
                    <button className="w-full h-16 mt-4 rounded-[24px] bg-white text-velvet-red font-black text-xl shadow-2xl active:scale-[0.98] transition-all flex items-center justify-center uppercase tracking-wide" onClick={() => router.push('/landing-page')}>
                        ĐĂNG KÝ NGAY
                    </button>
                    <div className="text-center mt-4">
                        <button className="text-white/70 text-sm font-semibold border-b border-white/20 pb-0.5" onClick={() => router.push('/dang-nhap-nhanh')}>
                            Đã có tài khoản? Đăng nhập
                        </button>
                    </div>
                </div>
                <div className="mt-auto text-center">
                    <p className="text-[11px] text-white/40 leading-relaxed px-6 mb-8">
                        Bằng cách đăng ký, bạn đồng ý với <span className="text-white/60 underline decoration-white/20">Điều khoản</span> & <span className="text-white/60 underline decoration-white/20">Chính sách bảo mật</span> của chúng tôi.
                    </p>
                    <div className="w-32 h-1.5 bg-white/20 rounded-full mx-auto mb-2"></div>
                </div>
            </div>
            <div className="fixed top-[-10%] left-[-10%] w-[80%] h-[80%] bg-white/5 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="fixed bottom-[15%] right-[-5%] w-[50%] h-[50%] bg-white/5 rounded-full blur-[100px] pointer-events-none"></div>

        </>
    );
}
