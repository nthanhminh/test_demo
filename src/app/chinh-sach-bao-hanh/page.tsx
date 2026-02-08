'use client';
import { useRouter } from 'next/navigation';

export default function ChinhSachBaoHanhPage() {
  const router = useRouter();
  return (
    <>
      <style jsx global>{`
body {
    font-family: "Manrope", sans-serif;
    background: linear-gradient(180deg, #A3080C 0%, #D71921 100%);
    min-height: 100vh;
    position: relative;
    }
/* Grainy texture and subtle spark dots */
.premium-overlay {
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
    font-weight: 600;
    }

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="premium-overlay"></div>
<div className="sparkles"></div>
<div className="relative z-10 flex h-auto min-h-screen w-full flex-col max-w-md mx-auto">
{/* Header */}
<div className="sticky top-0 z-50 flex items-center bg-transparent backdrop-blur-md p-4 pb-4 justify-between border-b border-white/10">
<div className="text-white flex size-10 items-center justify-center rounded-full hover:bg-white/10 cursor-pointer" onClick={() => router.back()}><span className="material-symbols-outlined">arrow_back_ios_new</span>
</div>
<h2 className="text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">Chính Sách Bảo Hành</h2>
</div>
<div className="p-4 space-y-6 pb-40">
{/* Glass Content Container */}
<div className="glass-container rounded-xl p-5">
{/* Headline Section 1 */}
<div className="mb-4">
<h2 className="text-white text-[22px] font-bold leading-tight pb-2">1. Thời gian bảo hành</h2>
<p className="text-white/80 text-base font-normal leading-relaxed">
                        Di Động Việt cam kết mang đến chế độ bảo hành vượt trội cho quý khách. Thời gian bảo hành bắt đầu tính từ ngày kích hoạt sản phẩm.
                    </p>
<ul className="mt-3 space-y-2">
<li className="flex items-start gap-2">
<span className="material-symbols-outlined text-sm pt-1">arrow_forward</span>
<span className="text-white/80">iPhone/iPad mới: <span className="highlight-gold">12 tháng 1 đổi 1</span></span>
</li>
<li className="flex items-start gap-2">
<span className="material-symbols-outlined text-sm pt-1">arrow_forward</span>
<span className="text-white/80">Phụ kiện Apple chính hãng: <span className="highlight-gold">06 tháng</span></span>
</li>
<li className="flex items-start gap-2">
<span className="material-symbols-outlined text-sm pt-1">arrow_forward</span>
<span className="text-white/80">Sản phẩm Likenew: <span className="highlight-gold">06 tháng</span> bảo hành toàn diện</span>
</li>
</ul>
</div>
{/* Headline Section 2 */}
<div className="mb-4 pt-4 border-t border-white/10">
<h2 className="text-white text-[22px] font-bold leading-tight pb-2">2. Điều kiện áp dụng</h2>
<div className="space-y-1">
<div className="flex gap-x-3 py-2 flex-row items-center">
<div className="h-5 w-5 rounded border-white/30 border-2 flex items-center justify-center bg-primary/20">
<span className="material-symbols-outlined text-[14px] text-white">check</span>
</div>
<p className="text-white/90 text-base font-normal leading-normal">Sản phẩm còn nguyên tem bảo hành</p>
</div>
<div className="flex gap-x-3 py-2 flex-row items-center">
<div className="h-5 w-5 rounded border-white/30 border-2 flex items-center justify-center bg-primary/20">
<span className="material-symbols-outlined text-[14px] text-white">check</span>
</div>
<p className="text-white/90 text-base font-normal leading-normal">Có hóa đơn điện tử trên app Di Động Việt</p>
</div>
<div className="flex gap-x-3 py-2 flex-row items-center">
<div className="h-5 w-5 rounded border-white/30 border-2 flex items-center justify-center bg-primary/20">
<span className="material-symbols-outlined text-[14px] text-white">check</span>
</div>
<p className="text-white/90 text-base font-normal leading-normal">Máy không có dấu hiệu can thiệp phần cứng</p>
</div>
</div>
</div>
{/* Headline Section 3 */}
<div className="mb-2 pt-4 border-t border-white/10">
<h2 className="text-white text-[22px] font-bold leading-tight pb-2">3. Các trường hợp từ chối</h2>
<p className="text-white/80 text-base font-normal leading-relaxed pb-3">
                        Rất tiếc, Di Động Việt không thể thực hiện bảo hành nếu thiết bị vi phạm các lỗi sau:
                    </p>
<div className="bg-black/20 rounded-lg p-4 space-y-3">
<div className="flex gap-3">
<span className="material-symbols-outlined text-primary">cancel</span>
<p className="text-white/80 text-sm">Sản phẩm bị vào nước, ẩm mốc, cháy nổ linh kiện.</p>
</div>
<div className="flex gap-3">
<span className="material-symbols-outlined text-primary">cancel</span>
<p className="text-white/80 text-sm">Máy bị biến dạng, móp méo, rơi vỡ do tác động ngoại lực.</p>
</div>
<div className="flex gap-3">
<span className="material-symbols-outlined text-primary">cancel</span>
<p className="text-white/80 text-sm">Tài khoản iCloud/Google bị khóa không thể truy cập.</p>
</div>
</div>
</div>
{/* Contact Note */}
<div className="mt-6 p-4 rounded-lg bg-primary/20 border border-primary/30 flex items-center gap-3">
<span className="material-symbols-outlined text-white">info</span>
<p className="text-xs text-white/90 leading-tight">Mọi thắc mắc về bảo hành quý khách có thể liên hệ tổng đài <span className="font-bold">1800 6018</span>.</p>
</div>
</div>
</div>
{/* Sticky Footer Buttons */}
<div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 space-y-3 bg-gradient-to-t from-black/60 to-transparent pb-8">
<button className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl glass-container text-white font-bold text-sm tracking-wide active:scale-95 transition-transform" onClick={() => console.log('Clicked: picture_as_pdf TẢI FILE PDF')}>
<span className="material-symbols-outlined">picture_as_pdf</span>
                TẢI FILE PDF
            </button>
<button className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-white text-primary font-bold text-md shadow-xl active:scale-95 transition-transform" onClick={() => console.log('Contact Support')}>
<span className="material-symbols-outlined">headset_mic</span>
                HỖ TRỢ KỸ THUẬT 24/7
            </button>
</div>
</div>

    </>
  );
}
