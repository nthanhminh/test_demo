'use client';

import { useRouter } from 'next/navigation';

export default function ChiTietAndCapNhatLichHenPage() {
    const router = useRouter();

    return (
        <>
            <style jsx global>{`
        body {
            background: linear-gradient(180deg, #A3080C 0%, #D71921 100%);
            background-attachment: fixed;
            min-height: 100vh;
            position: relative;
        }
        body::before {
            content: "";
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            opacity: 0.05;
            pointer-events: none;
            background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuAwAUK0dx3z8KRiGyn0SjsT4Maf_TEOsmpp6_xq2h9Dgqy_Xh8QpqXxtYf3gr75wlFqEedA7OHXDDn8EOgoM4WzP_IKC8HaKWTOdY3I5nwjOzVZpBy13tasqr9OxiO3rnFvQFVng00yA2MKWsyosQkQqZbAstLXquFklXImlcY3qBJJvXZGeqxvkGhThbdR3TelWkw94W4TQPtcCq36wfuJM6xo18nTJSOWblV8txr278emLWto2QSAJuci63WJHtM85KClIJmub0p3);
            z-index: 1;
        }
        .glass-card {
            background: rgba(255, 255, 255, 0.12);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.2);
        }
        .shimmer-card {
            position: relative;
            overflow: hidden;
        }
        .shimmer-card::after {
            content: "";
            position: absolute;
            top: -50%;
            left: -150%;
            width: 200%;
            height: 200%;
            background: linear-gradient(45deg, transparent 45%, rgba(255, 255, 255, 0.15) 50%, transparent 55%);
            transform: rotate(30deg);
            pointer-events: none;
            animation: shimmer 4s infinite linear;
        }
        .gold-gradient-text {
            background: linear-gradient(135deg, #FFD700 0%, #FDB931 50%, #FFD700 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .gold-badge {
            background: linear-gradient(135deg, #FFD700 0%, #FDB931 100%);
            box-shadow: 0 0 10px rgba(255, 215, 0, 0.4);
        }
        .emerald-glow {
            filter: drop-shadow(0 0 5px rgba(80, 200, 120, 0.6));
        }
    
        body {
            min-height: max(884px, 100dvh);
        }
      `}</style>

            <div className="sticky top-0 z-50 flex items-center bg-transparent backdrop-blur-md p-4 pb-2 justify-between border-b border-white/5">
                <div className="cursor-pointer flex size-12 shrink-0 items-center" onClick={() => router.back()}>
                    <span className="material-symbols-outlined cursor-pointer text-white">arrow_back_ios</span>
                </div>
                <div className="flex flex-col items-center">
                    <h2 className="text-white text-lg font-extrabold leading-tight tracking-tight">Lịch hẹn</h2>
                    <p className="text-[10px] uppercase tracking-widest text-white/70 font-semibold">14:30 - 24/10/2023</p>
                </div>
                <div className="flex w-12 items-center justify-end">
                    <button className="flex items-center justify-center rounded-full h-10 w-10 bg-white/10 text-white hover:bg-white/20 transition-colors" onClick={() => console.log('Clicked: more_horiz')}>
                        <span className="material-symbols-outlined">more_horiz</span>
                    </button>
                </div>
            </div>

            <main className="max-w-md mx-auto pb-36 relative z-10">
                <div className="glass-card m-4 p-5 rounded-24px">
                    <div className="flex flex-col gap-4">
                        <div className="flex gap-4 items-center">
                            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-20 w-20 border-2 border-white/40 shadow-xl" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBGwxJYpCkbFpPoHmeUsPlwgs-egij8wdt-qyghaNERt78zOakO3Dyx5w70Lz2BiSjbEo2wPoe1UjmX86iQRn9gcqe75ZLbDON-vPN0xXbfmu2PAsUVgglalXc5YjufoSGvgluKgEH-Ayji7NGLAdiQwMGW6_-COuc1A9NLB-3l5eGTGSZroK7JPRQBn8RnC8-Deztz41D0yigtHZzUboER_WevVqfX2TCRP2VCOGsZelSuZuxnHhMq6LYoaFSAoa1jUzMvi-b91rWB")' }}></div>
                            <div className="flex flex-col justify-center">
                                <div className="flex items-center gap-2">
                                    <p className="text-white text-xl font-extrabold leading-tight">Nguyễn Văn A</p>
                                    <span className="gold-badge text-red-900 text-[10px] px-2.5 py-0.5 rounded-full font-black uppercase tracking-wider">VIP Gold</span>
                                </div>
                                <p className="text-white/80 text-sm font-medium mt-1">0901 234 567</p>
                                <div className="flex gap-3 mt-3">
                                    <button className="flex items-center justify-center size-9 rounded-full bg-white/10 text-white border border-white/20 backdrop-blur-md hover:bg-white/30 transition-all" onClick={() => console.log('Contact Support')}>
                                        <span className="material-symbols-outlined text-lg">call</span>
                                    </button>
                                    <button className="flex items-center justify-center size-9 rounded-full bg-white/10 text-white border border-white/20 backdrop-blur-md hover:bg-white/30 transition-all" onClick={() => console.log('Contact Support')}>
                                        <span className="material-symbols-outlined text-lg">chat</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex gap-3 px-4 pb-4">
                    <div className="glass-card shimmer-card animate-pulse-glow flex-1 flex flex-col gap-1 rounded-24px p-5">
                        <p className="text-white/70 text-[10px] font-bold uppercase tracking-widest">Lần bảo dưỡng</p>
                        <p className="text-white text-3xl font-extrabold tracking-tight">12</p>
                        <div className="absolute -right-2 -top-2 opacity-30">
                            <span className="material-symbols-outlined !text-4xl text-white">verified</span>
                        </div>
                    </div>
                    <div className="glass-card shimmer-card animate-pulse-glow flex-1 flex flex-col gap-1 rounded-24px p-5">
                        <p className="text-white/70 text-[10px] font-bold uppercase tracking-widest">Điểm tích lũy</p>
                        <p className="text-white text-3xl font-extrabold tracking-tight">2,450</p>
                        <div className="absolute -right-2 -top-2 opacity-50">
                            <span className="material-symbols-outlined !text-4xl gold-gradient-text" style={{ filter: "drop-shadow(0 0 8px rgba(255, 215, 0, 0.4))" }}>stars</span>
                        </div>
                    </div>
                </div>

                <div className="px-4 pb-4">
                    <div className="glass-card rounded-24px p-5">
                        <div className="flex justify-between items-start mb-5">
                            <h3 className="text-white font-extrabold text-base tracking-tighter uppercase">Thông tin thiết bị</h3>
                            <span className="bg-white/20 text-white text-[10px] px-2.5 py-1 rounded-full font-bold border border-white/30">ƯU TIÊN</span>
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center pb-3 border-b border-white/5">
                                <span className="text-white/60 text-[11px] font-bold uppercase tracking-widest">Thiết bị</span>
                                <span className="text-white font-bold text-sm text-right">iPhone 15 Pro Max - 256GB</span>
                            </div>
                            <div className="flex justify-between items-center pb-3 border-b border-white/5">
                                <span className="text-white/60 text-[11px] font-bold uppercase tracking-widest">Tình trạng báo</span>
                                <span className="text-white font-bold text-sm text-right">Thay pin & Vệ sinh loa</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-white/60 text-[11px] font-bold uppercase tracking-widest">Kỹ thuật viên</span>
                                <span className="gold-gradient-text font-black text-sm uppercase tracking-tight">Trần Văn B</span>
                            </div>
                        </div>
                    </div>
                </div>

                <h3 className="text-white text-sm font-black uppercase tracking-[0.2em] px-6 pb-4 mt-6">Tiến độ xử lý</h3>
                <div className="grid grid-cols-[40px_1fr] gap-x-4 px-8">
                    <div className="flex flex-col items-center">
                        <div className="z-10 emerald-glow">
                            <span className="material-symbols-outlined !text-[28px] text-emerald-luxury fill-current">check_circle</span>
                        </div>
                        <div className="w-[2px] bg-emerald-luxury/40 h-8 my-1"></div>
                    </div>
                    <div className="flex flex-1 flex-col pb-6">
                        <p className="text-white text-base font-bold leading-none">Đã tiếp nhận</p>
                        <p className="text-white/60 text-[11px] font-medium mt-1">Xác nhận lúc 10:00 AM</p>
                    </div>

                    <div className="flex flex-col items-center">
                        <div className="z-10 emerald-glow">
                            <span className="material-symbols-outlined !text-[28px] text-emerald-luxury fill-current">check_circle</span>
                        </div>
                        <div className="w-[2px] bg-white/20 h-8 my-1"></div>
                    </div>
                    <div className="flex flex-1 flex-col pb-6">
                        <p className="text-white text-base font-bold leading-none">Đang kiểm tra</p>
                        <p className="text-white/60 text-[11px] font-medium mt-1">KTV đã nhận máy 10:30 AM</p>
                    </div>

                    <div className="flex flex-col items-center">
                        <div className="z-10 size-7 rounded-full bg-white/90 ring-4 ring-white/10 flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                            <span className="material-symbols-outlined !text-[16px] text-red-700 font-black">build</span>
                        </div>
                        <div className="w-[2px] bg-white/10 h-8 my-1"></div>
                    </div>
                    <div className="flex flex-1 flex-col pb-6">
                        <p className="text-white text-base font-black leading-none">Đang bảo dưỡng</p>
                        <p className="text-white/90 text-[11px] font-semibold mt-1">Đang tiến hành thay linh kiện</p>
                    </div>

                    <div className="flex flex-col items-center">
                        <div className="z-10 text-white/20">
                            <span className="material-symbols-outlined !text-[28px]">stars</span>
                        </div>
                    </div>
                    <div className="flex flex-1 flex-col">
                        <p className="text-white/30 text-base font-bold leading-none">Hoàn tất & Tích điểm</p>
                        <p className="text-white/20 text-[11px] font-medium mt-1">Chờ hoàn thiện</p>
                    </div>
                </div>

                <h3 className="text-white text-sm font-black uppercase tracking-[0.2em] px-6 pt-10 pb-4">Ghi chú & Hình ảnh</h3>
                <div className="px-4 space-y-4">
                    <div className="grid grid-cols-3 gap-3">
                        <div className="aspect-square glass-card rounded-24px flex items-center justify-center border-2 border-dashed border-white/20 cursor-pointer active:bg-white/5 transition-all">
                            <span className="material-symbols-outlined text-white/40 !text-3xl">add_a_photo</span>
                        </div>
                        <div className="aspect-square rounded-24px bg-cover bg-center border border-white/20 shadow-lg relative overflow-hidden" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCSD_0CRN1rHhNMMsqsuLA97ARpUM7AWck-cOQEqlSZKrC4dAs1VsjcRB_o22RX5Thy_20UJYzl0hMOFSNj09phPeo8H0jRdo-gSZcYn-7kjcTmkVoYCuxL0XmFITZoCzPxbnnmL-C6yRx_vypMKJPPaJgWOG21pya80K4myoM_l6pcBnU5lgfutKI7xdSQfW1XVSRuLe7hKXsfL_fFebd-3fq7Rc_hKF-ZgMTgOj0tYaPkkp87gR7XFmWUYZAkVRosT5zc_MrBA_Js')" }}>
                            <div className="absolute inset-0 bg-black/10"></div>
                        </div>
                        <div className="aspect-square rounded-24px bg-cover bg-center border border-white/20 shadow-lg relative overflow-hidden" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCF5S1KMoClXA3aPsA45mJ9t1Y4mGafY-md_UN42efmlQbagw_3UKJyeUINOJ1WrNt1VgZuu7kVLK9rcZxL5zyxER4pzRRuRV8kj5SSEOGeEFjT5d-cNapL6ngf_PJAZNLBXK9ju8nhVXsyzau3iJ1QLlwaZiC_75NGQn6QFoPphLXRgeSAtLiGD_7AsnBRCleNhI7LMdK78Mvlmh45Agt-nuBjUDhe8dUHCSqhHtcQf-Vj-CV2JMNXb5mBIoxPmZxoaNEwSy2WluNq')" }}>
                            <div className="absolute inset-0 bg-black/10"></div>
                        </div>
                    </div>
                    <textarea className="w-full glass-card border-none rounded-24px p-5 text-sm focus:ring-2 focus:ring-white/30 text-white placeholder:text-white/40 shadow-inner" placeholder="Nhập ghi chú tình trạng máy hoặc lưu ý của khách hàng..." rows={3}></textarea>
                </div>
            </main>

            <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#A3080C] via-[#A3080C]/80 to-transparent backdrop-blur-sm z-50">
                <div className="max-w-md mx-auto">
                    <button className="w-full bg-white text-red-700 py-4 rounded-24px font-black text-lg shadow-[0_15px_40px_rgba(0,0,0,0.4)] flex items-center justify-center gap-3 transition-all active:scale-95 uppercase tracking-tighter border border-white/50" onClick={() => console.log('Clicked: update Cập nhật trạng thái')}>
                        <span className="material-symbols-outlined !text-2xl font-bold">update</span>
                        Cập nhật trạng thái
                    </button>
                </div>
            </div>
        </>
    );
}
