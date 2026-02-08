'use client';

import { useRouter } from 'next/navigation';

export default function ButtonBaoDuongPage() {
  const router = useRouter();

    return (
        <>
            <style jsx global>{`
@layer base {
    body {
        @apply font-display text-white min-h-screen antialiased; background: linear-gradient(180deg, #A3080C 0%, #D71921 100%);
        background-attachment: fixed;
        }
    }
.grain-texture {
    position: fixed;
    inset: 0;
    z-index: 1;
    opacity: 0.05;
    pointer-events: none;
    background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuBoc1sULuUueXfH0cdxluHvRlV5uqIFbvQ_QJLDn6dzUHTZ3l4g8Wnhlfzoj4acHDRt2aqR0BqtsnlFmchCF5-WP1xAGRQE-EWZzLvh-qxWKCvCP4aHaZVLm1sOoyWvh2VG4G5FXd49ciO_1SFK425u-IWenJ0W1ahZsXGUBbPslRmS-eunEut_wwt3gJXnreiO6W3C7lNOrFYqv-5M3Io1UVTnKL1ZqiNUlkh5vUSK0Bnswkavm1MgIWF_EG-Z5EqfgAprygn4cezM);
    }
.ambient-light {
    position: fixed;
    top: -10%;
    left: 50%;
    transform: translatex(-50%);
    width: 150%;
    height: 50%;
    background: radial-gradient(circle at center, rgba(255, 255, 255, 0.15) 0%, transparent 70%);
    pointer-events: none;
    z-index: 2;
    }
.glass-card {
    @apply backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl shadow-black/20;
    }
.material-symbols-outlined {
    font-variation-settings: "FILL" 0, "wght" 400, "GRAD" 0, "opsz" 24;
    }
.no-scrollbar::-webkit-scrollbar {
    display: none;
    }
.no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
    }
.glowing-indicator {
    box-shadow: 0 0 15px rgba(251, 191, 36, 0.6);
    }

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

            <div className="grain-texture"></div>
            <div className="ambient-light"></div>
            <header className="sticky top-0 z-50 bg-transparent backdrop-blur-md border-b border-white/10">
                <div className="flex items-center p-4 justify-between max-w-md mx-auto">
                    <div className="flex size-10 shrink-0 items-center justify-start cursor-pointer" onClick={() => router.back()}><span className="material-symbols-outlined text-white">arrow_back_ios</span>
                    </div>
                    <h2 className="text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center">Lịch trình bảo dưỡng</h2>
                    <div className="flex w-10 items-center justify-end">
                        <button className="flex items-center justify-center rounded-lg h-10 bg-transparent text-white" onClick={() => console.log('Clicked: more_horiz')}>
                            <span className="material-symbols-outlined">more_horiz</span>
                        </button>
                    </div>
                </div>
            </header>
            <main className="relative z-10 max-w-md mx-auto pb-32">
                <div className="px-4">
                    <div className="flex border-b border-white/10 gap-8">
                        <a className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-white/60 pb-3 pt-4" href="#" onClick={(e) => { e.preventDefault(); console.log('Link Clicked: Tổng quan'); }}>
                            <p className="text-sm font-bold leading-normal tracking-wide">Tổng quan</p>
                        </a>
                        <a className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-white/60 pb-3 pt-4" href="#" onClick={(e) => { e.preventDefault(); console.log('Link Clicked: Bảo hành'); }}>
                            <p className="text-sm font-bold leading-normal tracking-wide">Bảo hành</p>
                        </a>
                        <a className="flex flex-col items-center justify-center border-b-[3px] border-b-white pb-3 pt-4" href="#" onClick={(e) => { e.preventDefault(); console.log('Link Clicked: Bảo dưỡng'); }}>
                            <p className="text-sm font-bold leading-normal tracking-wide text-white">Bảo dưỡng</p>
                        </a>
                    </div>
                </div>
                <div className="flex overflow-x-auto no-scrollbar pt-6 pb-2">
                    <div className="flex items-stretch px-4 gap-4">
                        <div className="flex flex-col gap-3 rounded-2xl min-w-[300px] glass-card p-3 ring-1 ring-white/30">
                            <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl overflow-hidden relative shadow-inner" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDMUlDCgUNwtkCOOUosq8qjAHIsOsEqkuu41gUN9HYRFfWFAyxvWT1EgBqEmkl27zNGVhRhNs5YuaHZHmY_bEXqfBc2FLzRJnQUOJXsMdo5Qv9Ew9a8d5_ywkbBwX0gYjrTcwKVvwlLfGp6ODXTRYrGHnyXj_VWsMAybyznNDMZg9SThtz0fGmnT4_GLB-wiWOlfMUdLBDU8QQtvq_rm3di9cw99_PJnjUzNDEcY1ZyNylBdhQ9comKRsSHzbs0uwer1Jqi0U6cXSaM")' }}>
                                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold text-polarize-red-dark uppercase tracking-widest">Đang sử dụng</div>
                            </div>
                            <div>
                                <div className="flex justify-between items-start">
                                    <p className="text-white text-base font-bold">VinFast VF8 Plus</p>
                                    <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-green/20 text-emerald-green border border-emerald-green/30 rounded-full uppercase">Bảo hành Tiêu chuẩn</span>
                                </div>
                                <p className="text-white/60 text-xs font-normal mt-1">S/N: VN-882-9910-X</p>
                                <p className="text-white/60 text-xs font-normal">Ngày mua: 12/10/2023</p>
                            </div>
                        </div>
                        <div className="flex flex-col gap-3 rounded-2xl min-w-[300px] glass-card p-3 opacity-50">
                            <div className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl overflow-hidden" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDCcG64VeVyrT7INTZhZgj0iCMLWiWZn9xjwb3eNfjXMdEJptHdGtXBOvqcq5x-p9k1dTd3i2pTfxt_IJ3b1VXmhDmcbKXaWAwclQwcofbNyts_uaXwqVkFG0-xIWsduM1gSfOoW6JbY17-14rd5GFzV8ndJsHn5Wq9ROBSdL1L1p5Xj5yGAcURUARgwBOvociTQy2TGAcNwInwzeH8tNdPIvE61mAoXx_qAtjk6czHiHur-cfMdamYoK8lrRWw79RNx8CoSL7HX2Sy")' }}></div>
                            <div>
                                <p className="text-white text-base font-bold">Sản phẩm khác</p>
                                <p className="text-white/60 text-xs font-normal">Đã đăng ký</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="px-4 pt-8">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-white text-xl font-extrabold tracking-tight">Tiến độ bảo trì</h3>
                        <span className="text-[11px] font-bold text-white bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm ring-1 ring-white/30">Kỳ tới sau 12 ngày</span>
                    </div>
                    <div className="grid grid-cols-[40px_1fr] gap-x-3">
                        <div className="flex flex-col items-center">
                            <div className="z-10 bg-emerald-green rounded-full p-1.5 flex items-center justify-center ring-4 ring-emerald-green/20">
                                <span className="material-symbols-outlined text-white text-sm font-bold">check</span>
                            </div>
                            <div className="w-0.5 bg-emerald-green h-28 my-1"></div>
                        </div>
                        <div className="pb-8">
                            <div className="glass-card rounded-2xl p-4">
                                <div className="flex justify-between items-start mb-1">
                                    <p className="text-white text-base font-bold">Bảo dưỡng 1.000 km</p>
                                    <span className="text-[10px] font-bold text-emerald-green uppercase tracking-wider">Đã hoàn thành</span>
                                </div>
                                <p className="text-white/70 text-sm mb-3">Kiểm tra an toàn ban đầu và tối ưu hóa chất lỏng</p>
                                <div className="flex items-center gap-2 text-[11px] text-white/50">
                                    <span className="material-symbols-outlined text-xs">calendar_month</span>
                                    <span>15/11/2023 • Trung tâm bảo hành 01</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="z-10 bg-glowing-yellow rounded-full p-1.5 flex items-center justify-center glowing-indicator ring-4 ring-glowing-yellow/30">
                                <span className="material-symbols-outlined text-polarize-red-dark text-sm font-bold">priority_high</span>
                            </div>
                            <div className="w-0.5 bg-gradient-to-b from-glowing-yellow to-white/10 h-32 my-1"></div>
                        </div>
                        <div className="pb-8">
                            <div className="glass-card rounded-2xl p-4 ring-1 ring-glowing-yellow/40">
                                <div className="flex justify-between items-start mb-1">
                                    <p className="text-white text-base font-bold">Tối ưu hóa Pin</p>
                                    <span className="text-[10px] font-bold text-glowing-yellow uppercase tracking-wider">Quá hạn</span>
                                </div>
                                <p className="text-white/80 text-sm mb-3">Cập nhật firmware hệ thống để tăng hiệu suất năng lượng</p>
                                <div className="flex items-center gap-2 text-[11px] text-glowing-yellow">
                                    <span className="material-symbols-outlined text-xs">warning</span>
                                    <span>Hạn chót 01/03/2024 (15 ngày trước)</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="z-10 bg-white/20 rounded-full p-1.5 flex items-center justify-center ring-1 ring-white/30">
                                <span className="material-symbols-outlined text-white text-sm font-bold">schedule</span>
                            </div>
                            <div className="w-0.5 bg-white/10 h-32 my-1"></div>
                        </div>
                        <div className="pb-8">
                            <div className="glass-card rounded-2xl p-4">
                                <div className="flex justify-between items-start mb-1">
                                    <p className="text-white text-base font-bold">Bảo dưỡng định kỳ 5.000 km</p>
                                    <span className="text-[10px] font-bold text-white/60 uppercase tracking-wider">Sắp tới</span>
                                </div>
                                <p className="text-white/70 text-sm mb-4">Quét hệ thống toàn diện, đảo lốp và lọc nội thất</p>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-[11px] text-white/50">
                                        <span className="material-symbols-outlined text-xs">calendar_today</span>
                                        <span>Dự kiến tháng 05/2024</span>
                                    </div>
                                    <button className="bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold uppercase px-3 py-1.5 rounded-lg tracking-wider border border-white/20 transition-colors" onClick={() => console.log('Clicked: Chỉnh sửa')}>Chỉnh sửa</button>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="z-10 bg-white/10 rounded-full p-1.5 flex items-center justify-center">
                                <span className="material-symbols-outlined text-white/40 text-sm font-bold">lock</span>
                            </div>
                        </div>
                        <div className="pb-12">
                            <div className="glass-card rounded-2xl p-4 opacity-40">
                                <p className="text-white text-base font-bold">Đại tu 10.000 km</p>
                                <p className="text-white/50 text-[11px] mt-1">Dự kiến: Tháng 10/2024</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <footer className="fixed bottom-0 left-0 right-0 p-6 bg-transparent backdrop-blur-2xl z-50">
                <div className="max-w-md mx-auto">
                    <button className="w-full bg-white hover:bg-white/90 text-polarize-red-dark font-extrabold py-4 rounded-2xl flex items-center justify-center gap-3 transition-all active:scale-[0.97] shadow-2xl shadow-black/40" onClick={() => console.log('Clicked: event_available Đặt lịch bảo dưỡng')}>
                        <span className="material-symbols-outlined font-bold">event_available</span>
                        <span className="uppercase tracking-wider">Đặt lịch bảo dưỡng</span>
                    </button>
                    <div className="h-4"></div>
                </div>
            </footer>

        </>
    );
}
