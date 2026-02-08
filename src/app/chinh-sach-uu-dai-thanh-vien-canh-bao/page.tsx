'use client';
import { useRouter } from 'next/navigation';

export default function ChinhSachUuDaiThanhVienCanhBaoPage() {
  const router = useRouter();
  return (
    <>
      <style jsx global>{`

    @layer utilities {
      .master-background {
        background: linear-gradient(180deg, #A3080C 0%, #D71921 100%);
        position: relative;
        min-height: 100vh;
        overflow-x: hidden;
      }
      .fine-grain {
        position: absolute;
        inset: 0;
        opacity: 0.15;
        pointer-events: none;
        background-image: url("https://www.transparenttextures.com/patterns/stardust.png");
        mix-blend-mode: soft-light;
        z-index: 1;
      }
      .light-bloom {
        position: absolute;
        top: 30%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 140%;
        height: 60%;
        background: radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, rgba(215, 25, 33, 0) 70%);
        filter: blur(60px);
        pointer-events: none;
        z-index: 2;
      }
      .floating-sparkle {
        position: absolute;
        width: 2px;
        height: 2px;
        background: white;
        border-radius: 50%;
        opacity: 0.6;
        box-shadow: 0 0 10px 1px rgba(255, 255, 255, 0.4);
        pointer-events: none;
        z-index: 3;
      }
      .frosted-glass {
        background: rgba(255, 255, 255, 0.08);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 255, 255, 0.15);
        box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
      }
      .policy-item {
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      }
      .policy-item:last-child {
        border-bottom: none;
      }
      .glow-red {
        box-shadow: 0 0 15px rgba(255, 77, 77, 0.4);
      }
      .glow-blue {
        box-shadow: 0 0 15px rgba(0, 163, 255, 0.4);
      }
      .glow-emerald {
        box-shadow: 0 0 15px rgba(16, 185, 129, 0.4);
      }
    }
  

    body {
      min-height: max(884px, 100dvh);
    }
  

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="master-background flex flex-col pb-24">
<div className="fine-grain"></div>
<div className="light-bloom"></div>
<div className="floating-sparkle" style={{ top: "10%", left: "15%" }}></div>
<div className="floating-sparkle" style={{ top: "40%", left: "85%" }}></div>
<div className="floating-sparkle" style={{ top: "70%", left: "5%" }}></div>
<div className="floating-sparkle" style={{ top: "85%", left: "75%" }}></div>
<div className="relative flex items-center p-6 justify-between z-10 pt-12">
<div className="text-white flex size-10 items-center justify-start cursor-pointer active:opacity-60" onClick={() => router.back()}><span className="material-symbols-outlined text-[24px]">arrow_back_ios</span>
</div>
<h1 className="text-white text-sm font-extrabold leading-tight tracking-[0.3em] flex-1 text-center uppercase">CHÍNH SÁCH ƯU ĐÃI THÀNH VIÊN</h1>
<div className="flex size-10 items-center justify-end"></div>
</div>
<div className="relative px-5 mt-4 z-10 flex-grow">
<div className="frosted-glass rounded-[32px] overflow-hidden">
<div className="p-6 pb-6 text-center border-b border-white/10">
<p className="text-white/60 text-[10px] font-bold uppercase tracking-widest mb-1">Điều khoản chương trình</p>
<p className="text-white text-xs leading-relaxed opacity-80 px-4">Vui lòng đọc kỹ các chính sách và điều khoản để đảm bảo quyền lợi thành viên của bạn.</p>
</div>
<div className="flex flex-col">
<div className="policy-item p-6 flex gap-5">
<div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-warning-red/10 flex items-center justify-center border border-warning-red/30 glow-red">
<span className="material-symbols-outlined text-warning-red text-2xl font-semibold">report</span>
</div>
<div className="flex-1">
<h3 className="text-white font-bold text-base tracking-wide mb-2">(a) Đình chỉ / Chấm dứt tài khoản</h3>
<p className="text-ivory-text text-sm leading-relaxed">
                Tài khoản sẽ bị đình chỉ hoặc chấm dứt vĩnh viễn trong các trường hợp: vi phạm điều khoản chương trình, có hành vi gian lận hoặc phát hiện các giao dịch bất thường ảnh hưởng đến hệ thống.
              </p>
</div>
</div>
<div className="policy-item p-6 flex gap-5">
<div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-security-blue/10 flex items-center justify-center border border-security-blue/30 glow-blue">
<span className="material-symbols-outlined text-security-blue text-2xl font-semibold">verified_user</span>
</div>
<div className="flex-1">
<h3 className="text-white font-bold text-base tracking-wide mb-2">(b) Quyền sở hữu tài khoản</h3>
<p className="text-ivory-text text-sm leading-relaxed">
                Mỗi khách hàng chỉ được sở hữu và sử dụng 1 tài khoản duy nhất. Tài khoản thành viên là định danh cá nhân, không thể chuyển nhượng, mua bán hoặc chia sẻ cho người khác dưới mọi hình thức.
              </p>
</div>
</div>
<div className="policy-item p-6 flex gap-5">
<div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-success-emerald/10 flex items-center justify-center border border-success-emerald/30 glow-emerald">
<span className="material-symbols-outlined text-success-emerald text-2xl font-semibold">account_balance_wallet</span>
</div>
<div className="flex-1">
<h3 className="text-white font-bold text-base tracking-wide mb-2">(c) Quy tắc tích điểm cá nhân</h3>
<p className="text-ivory-text text-sm leading-relaxed">
                Hệ thống chỉ thực hiện tích lũy điểm thưởng cho các giao dịch mua sắm của chính chủ tài khoản. Các giao dịch hộ hoặc không chứng minh được quyền sở hữu sẽ không được ghi nhận điểm.
              </p>
</div>
</div>
</div>
</div>
<p className="text-center mt-8 text-white/40 text-[10px] px-10 leading-relaxed font-medium uppercase tracking-widest">
        Nội dung chính sách có hiệu lực từ ngày cập nhật gần nhất
      </p>
</div>
<div className="fixed bottom-0 left-0 right-0 p-6 z-50 bg-gradient-to-t from-black/20 to-transparent">
<button className="w-full h-16 bg-white rounded-2xl flex items-center justify-center gap-4 shadow-[0_20px_40px_rgba(0,0,0,0.3)] active:scale-[0.97] transition-all" onClick={() => console.log('Contact Support')}>
<span className="material-symbols-outlined text-velvet-red-start font-bold">headset_mic</span>
<span className="text-velvet-red-start font-extrabold uppercase tracking-[0.2em] text-sm">HỖ TRỢ KỸ THUẬT 24/7</span>
</button>
</div>
</div>

    </>
  );
}
