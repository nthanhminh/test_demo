'use client';
import { useRouter } from 'next/navigation';

export default function ChinhSachBaoMatPage() {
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
                opacity: 0.18;
                pointer-events: none;
                background-image: url("https://www.transparenttextures.com/patterns/stardust.png");
                mix-blend-mode: soft-light;
                z-index: 1;
            }
            .light-bloom {
                position: absolute;
                top: 20%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 150%;
                height: 70%;
                background: radial-gradient(circle, rgba(255, 255, 255, 0.12) 0%, rgba(215, 25, 33, 0) 70%);
                filter: blur(80px);
                pointer-events: none;
                z-index: 2;
            }
            .frosted-glass {
                background: rgba(255, 255, 255, 0.08);
                backdrop-filter: blur(25px);
                -webkit-backdrop-filter: blur(25px);
                border: 1px solid rgba(255, 255, 255, 0.12);
                box-shadow: 0 12px 40px 0 rgba(0, 0, 0, 0.4);
            }
            .policy-point {
                border-bottom: 1px solid rgba(255, 255, 255, 0.05);
            }
            .policy-point:last-child {
                border-bottom: none;
            }
        }
    

        body {
            min-height: max(884px, 100dvh);
            margin: 0;
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="master-background flex flex-col pb-28">
<div className="fine-grain"></div>
<div className="light-bloom"></div>
<div className="relative flex items-center p-6 justify-between z-10 pt-14">
<div className="text-white flex size-10 items-center justify-start cursor-pointer active:opacity-60 transition-opacity" onClick={() => router.back()}><span className="material-symbols-outlined text-[24px]">arrow_back_ios</span>
</div>
<h1 className="text-white text-base font-extrabold leading-tight tracking-[0.25em] flex-1 text-center uppercase">CHÍNH SÁCH BẢO MẬT</h1>
<div className="flex size-10 items-center justify-end"></div>
</div>
<div className="relative px-5 mt-4 z-10 flex-grow">
<div className="frosted-glass rounded-[24px] overflow-hidden">
<div className="p-8 text-center border-b border-white/10 bg-white/5">
<div className="flex justify-center mb-4">
<span className="material-symbols-outlined text-white text-4xl opacity-90">shield_lock</span>
</div>
<p className="text-white text-sm leading-relaxed font-medium">
                        Chúng tôi cam kết luôn tuân thủ nghiêm ngặt các quy định của pháp luật về bảo vệ dữ liệu cá nhân và khẳng định <span className="font-extrabold underline decoration-white/30 underline-offset-4 text-white">KHÔNG</span> bao giờ chia sẻ thông tin của bạn cho bất kỳ bên thứ ba nào khi chưa có sự đồng ý.
                    </p>
</div>
<div className="p-6">
<h3 className="text-white font-bold text-xs uppercase tracking-widest mb-6 opacity-60 text-center">Chúng tôi thu thập thông tin khi:</h3>
<div className="space-y-1">
<div className="policy-point py-4 flex items-center gap-4">
<span className="material-symbols-outlined text-white/40 text-xl">language</span>
<span className="text-white text-[15px] font-medium leading-snug">Truy cập website hoặc ứng dụng di động</span>
</div>
<div className="policy-point py-4 flex items-center gap-4">
<span className="material-symbols-outlined text-white/40 text-xl">person_add</span>
<span className="text-white text-[15px] font-medium leading-snug">Đăng ký tài khoản thành viên mới</span>
</div>
<div className="policy-point py-4 flex items-center gap-4">
<span className="material-symbols-outlined text-white/40 text-xl">shopping_bag</span>
<span className="text-white text-[15px] font-medium leading-snug">Thực hiện đặt hàng và thanh toán</span>
</div>
<div className="policy-point py-4 flex items-center gap-4">
<span className="material-symbols-outlined text-white/40 text-xl">mail</span>
<span className="text-white text-[15px] font-medium leading-snug">Đăng ký nhận bản tin và ưu đãi</span>
</div>
<div className="policy-point py-4 flex items-center gap-4">
<span className="material-symbols-outlined text-white/40 text-xl">rate_review</span>
<span className="text-white text-[15px] font-medium leading-snug">Tham gia các chương trình khảo sát</span>
</div>
<div className="policy-point py-4 flex items-center gap-4">
<span className="material-symbols-outlined text-white/40 text-xl">support_agent</span>
<span className="text-white text-[15px] font-medium leading-snug">Gửi khiếu nại hoặc yêu cầu hỗ trợ</span>
</div>
<div className="policy-point py-4 flex items-center gap-4">
<span className="material-symbols-outlined text-white/40 text-xl">forum</span>
<span className="text-white text-[15px] font-medium leading-snug">Trao đổi qua điện thoại, email, mạng xã hội</span>
</div>
</div>
</div>
</div>
<p className="text-center mt-8 text-white/40 text-[10px] px-10 leading-relaxed font-medium uppercase tracking-[0.15em]">
                Quyền riêng tư của bạn là ưu tiên hàng đầu của chúng tôi
            </p>
</div>
<div className="fixed bottom-0 left-0 right-0 p-6 z-50 bg-gradient-to-t from-black/40 to-transparent">
<button className="w-full h-16 bg-white rounded-2xl flex items-center justify-center gap-4 shadow-[0_20px_40px_rgba(0,0,0,0.4)] active:scale-[0.98] transition-all" onClick={() => console.log('Contact Support')}>
<span className="material-symbols-outlined text-velvet-red-start font-bold">headset_mic</span>
<span className="text-velvet-red-start font-extrabold uppercase tracking-[0.2em] text-sm">HỖ TRỢ KỸ THUẬT 24/7</span>
</button>
</div>
</div>

    </>
  );
}
