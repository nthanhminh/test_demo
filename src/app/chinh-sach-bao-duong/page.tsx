'use client';
import { useRouter } from 'next/navigation';

export default function ChinhSachBaoDuongPage() {
  const router = useRouter();
  return (
    <>
      <style jsx global>{`

        :root {
            --primary-gradient-start: #A3080C;
            --primary-gradient-end: #D71921;
        }
        body {
            font-family: "Manrope", sans-serif;
            background: linear-gradient(180deg, var(--primary-gradient-start) 0%, var(--primary-gradient-end) 100%);
            min-height: 100vh;
            position: relative;
        }.premium-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            background-image: url(https://lh3.googleusercontent.com/aida-public/AB6AXuDAkhK6s3ydvurDJcyfpMTipMqPZX0Ljr05lzQFp7oibgvfxpgNilv-SEyPvhkYI1eyU-kGiH0cmqB8fYV6xkvy3qVoyku-6aYL8WbTm0QvFqWXiTiI1GOwFIxG3CJEPoojWJ155AVcHFSYxFcEKWCmjMc5sZ2sLESx-qXyhZiGtWtdTc2EvqSSZU5oKof5Wgng2HbopqHnKkaXdoLZYRFV7MFT06uecweJtpjNEOwMfKo6lg4w9GNncXWe1VseQa5Th0fJBJLLhnbd);
            opacity: 0.05;
            z-index: 1;
        }
        .sparkles {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            background-image: radial-gradient(circle, white 1px, transparent 1px);
            background-size: 50px 50px;
            opacity: 0.1;
            z-index: 2;
        }
        .glass-container {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.15);
            box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
        }
        .highlight-gold {
            color: #FFD700;
            font-weight: 700;
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="premium-overlay"></div>
<div className="sparkles"></div>
<div className="relative z-10 flex h-auto min-h-screen w-full flex-col max-w-md mx-auto">
<div className="sticky top-0 z-50 flex items-center bg-transparent backdrop-blur-md p-4 pb-4 justify-between border-b border-white/10">
<div className="text-white flex size-10 items-center justify-center rounded-full hover:bg-white/10 cursor-pointer" onClick={() => router.back()}><span className="material-symbols-outlined">arrow_back_ios_new</span>
</div>
<h2 className="text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">Chính Sách Bảo Dưỡng</h2>
</div>
<div className="p-4 space-y-6 pb-48">
<div className="glass-container rounded-xl p-5">
<div className="mb-6">
<h2 className="text-white text-[20px] font-bold leading-tight pb-3">1. Mốc bảo dưỡng định kỳ</h2>
<div className="space-y-4">
<div className="flex items-start gap-3 bg-white/5 p-3 rounded-lg border border-white/10">
<span className="material-symbols-outlined text-primary pt-0.5">event_repeat</span>
<div>
<p className="text-white/80 text-sm">Lần đầu:</p>
<p className="text-white font-medium"><span className="highlight-gold text-lg">1.000km</span> hoặc <span className="highlight-gold text-lg">1 tháng</span></p>
</div>
</div>
<div className="flex items-start gap-3 bg-white/5 p-3 rounded-lg border border-white/10">
<span className="material-symbols-outlined text-primary pt-0.5">schedule</span>
<div>
<p className="text-white/80 text-sm">Định kỳ:</p>
<p className="text-white font-medium">Mỗi <span className="highlight-gold text-lg">5.000km</span> hoặc <span className="highlight-gold text-lg">6 tháng</span></p>
</div>
</div>
</div>
</div>
<div className="mb-6 pt-5 border-t border-white/10">
<h2 className="text-white text-[20px] font-bold leading-tight pb-3">2. Quyền lợi bảo dưỡng</h2>
<div className="space-y-3">
<div className="flex gap-x-3 items-center">
<div className="h-6 w-6 rounded-full border-white/30 border-2 flex items-center justify-center bg-primary/20">
<span className="material-symbols-outlined text-[16px] text-white">check</span>
</div>
<p className="text-white/90 text-base font-medium">Miễn phí kiểm tra tổng quát</p>
</div>
<div className="flex gap-x-3 items-center">
<div className="h-6 w-6 rounded-full border-white/30 border-2 flex items-center justify-center bg-primary/20">
<span className="material-symbols-outlined text-[16px] text-white">check</span>
</div>
<p className="text-white/90 text-base font-medium">Giảm <span className="highlight-gold">10%</span> phụ tùng tiêu hao</p>
</div>
<div className="flex gap-x-3 items-center">
<div className="h-6 w-6 rounded-full border-white/30 border-2 flex items-center justify-center bg-primary/20">
<span className="material-symbols-outlined text-[16px] text-white">check</span>
</div>
<p className="text-white/90 text-base font-medium">Vệ sinh xe miễn phí</p>
</div>
</div>
</div>
<div className="pt-5 border-t border-white/10">
<h2 className="text-white text-[20px] font-bold leading-tight pb-3">3. Lưu ý quan trọng</h2>
<div className="bg-black/20 rounded-lg p-4 space-y-4">
<div className="flex gap-3">
<span className="material-symbols-outlined text-primary">warning</span>
<p className="text-white/80 text-sm leading-relaxed">Sử dụng linh kiện chính hãng để đảm bảo hiệu suất và an toàn tối ưu cho phương tiện.</p>
</div>
<div className="flex gap-3">
<span className="material-symbols-outlined text-primary">sync</span>
<p className="text-white/80 text-sm leading-relaxed">Cập nhật số KM trên App thường xuyên để nhận được nhắc lịch bảo dưỡng chính xác nhất.</p>
</div>
</div>
</div>
<div className="mt-6 p-4 rounded-lg bg-primary/20 border border-primary/30 flex items-center gap-3">
<span className="material-symbols-outlined text-white">contact_support</span>
<p className="text-xs text-white/90 leading-tight">Cần hỗ trợ ngay? Liên hệ tổng đài kỹ thuật <span className="font-bold">1800 6018</span>.</p>
</div>
</div>
</div>
<div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 space-y-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent pb-8 z-50">
<button className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-primary text-white font-bold text-sm tracking-wide active:scale-95 transition-transform shadow-lg" onClick={() => console.log('Clicked: picture_as_pdf TẢI FILE PDF')}>
<span className="material-symbols-outlined">picture_as_pdf</span>
                TẢI FILE PDF
            </button>
<button className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-white text-primary font-bold text-base shadow-2xl active:scale-95 transition-transform" onClick={() => console.log('Contact Support')}>
<span className="material-symbols-outlined fill-1">headset_mic</span>
                HỖ TRỢ KỸ THUẬT 24/7
            </button>
</div>
</div>

    </>
  );
}
