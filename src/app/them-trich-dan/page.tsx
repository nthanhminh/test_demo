'use client';

import { useRouter } from 'next/navigation';

export default function ThemTrichDanPage() {
  const router = useRouter();

  return (
    <>
      <style jsx global>{`

        @layer utilities {
            .paper-texture {
                background-image: url("https://www.transparenttextures.com/patterns/handmade-paper.png");
            }
            .film-grain::after {
                content: "";
                position: absolute;
                inset: 0;
                background-image: url("https://www.transparenttextures.com/patterns/stardust.png");
                opacity: 0.12;
                pointer-events: none;
                z-index: 100;
            }
            .glass-morphism {
                background: rgba(255, 255, 255, 0.4);
                backdrop-filter: blur(12px);
                border: 1px solid rgba(255, 255, 255, 0.5);
                box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.07);
            }
            .torn-paper-edge {
                position: relative;
                clip-path: polygon(
                    0% 5%, 5% 0%, 15% 5%, 25% 0%, 35% 5%, 45% 0%, 55% 5%, 65% 0%, 75% 5%, 85% 0%, 95% 5%, 100% 0%,
                    100% 100%, 95% 95%, 85% 100%, 75% 95%, 65% 100%, 55% 95%, 45% 100%, 35% 95%, 25% 100%, 15% 95%, 5% 100%, 0% 95%
                );
            }
            .soft-depth {
                box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05);
            }
        }
    

    body {
      min-height: max(884px, 100dvh);
    }
  
      `}</style>

<div className="relative h-screen w-full flex flex-col paper-texture film-grain overflow-hidden">
<div className="relative z-50 flex items-center justify-between p-6">
<button className="flex items-center justify-center size-10 rounded-full bg-white/40 border border-black/5 active:scale-90 transition-transform" onClick={() => router.back()}>
<span className="material-symbols-outlined text-xl font-light">arrow_back</span>
</button>
<h2 className="font-serif text-lg italic font-medium">Thêm trích dẫn</h2>
<div className="size-10"></div> 
</div>
<div className="flex-1 px-6 flex flex-col gap-8 overflow-y-auto pb-10">
<div className="w-full">
<p className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-40 mb-3 ml-1">Lời tự sự của bạn</p>
<div className="glass-morphism rounded-3xl p-6 min-h-[220px] flex flex-col relative soft-depth">
<textarea className="bg-transparent border-none focus:ring-0 w-full flex-1 resize-none font-handwriting text-2xl placeholder:opacity-30 text-vintage-ink leading-relaxed" placeholder="Nhập trích dẫn truyền cảm hứng của riêng bạn..."></textarea>
<div className="flex justify-end mt-2">
<span className="material-symbols-outlined text-brand-red/40">format_quote</span>
</div>
</div>
</div>
<div className="w-full flex-1">
<div className="flex items-center justify-between mb-4 px-1">
<p className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-40">Gợi ý truyền cảm hứng</p>
<button className="text-[10px] font-semibold text-brand-red/60 uppercase tracking-widest" onClick={() => console.log('Clicked: Làm mới')}>Làm mới</button>
</div>
<div className="flex flex-wrap gap-4 items-start">
<button className="torn-paper-edge bg-white px-5 py-3 soft-depth rotate-[-2deg] active:scale-95 transition-transform max-w-[85%]" onClick={() => console.log('Clicked: \"Hạnh phúc không phải là điểm đến, mà là hành trình chúng ta đang đi.\"')}>
<p className="font-handwriting text-lg text-left leading-tight">
                            "Hạnh phúc không phải là điểm đến, mà là hành trình chúng ta đang đi."
                        </p>
</button>
<button className="torn-paper-edge bg-soft-red px-5 py-3 soft-depth rotate-[1deg] active:scale-95 transition-transform" onClick={() => console.log('Clicked: \"Sống rực rỡ như những đóa hoa.\"')}>
<p className="font-handwriting text-lg text-brand-red leading-tight">
                            "Sống rực rỡ như những đóa hoa."
                        </p>
</button>
<button className="torn-paper-edge bg-white px-5 py-3 soft-depth rotate-[-1deg] active:scale-95 transition-transform" onClick={() => console.log('Clicked: \"Believe in the magic of new beginnings.\"')}>
<p className="font-handwriting text-lg text-left leading-tight">
                            "Believe in the magic of new beginnings."
                        </p>
</button>
<button className="torn-paper-edge bg-white px-5 py-3 soft-depth rotate-[3deg] active:scale-95 transition-transform max-w-[90%]" onClick={() => console.log('Clicked: \"Đừng chờ đợi cơ hội, hãy tự tạo ra nó.\"')}>
<p className="font-handwriting text-lg text-left leading-tight">
                            "Đừng chờ đợi cơ hội, hãy tự tạo ra nó."
                        </p>
</button>
</div>
</div>
</div>
<div className="relative z-50 p-6 pt-2 bg-gradient-to-t from-cream-bg via-cream-bg to-transparent">
<button className="w-full bg-brand-red text-white py-5 rounded-full font-bold tracking-[0.2em] text-[13px] shadow-[0_12px_25px_-5px_rgba(227,24,55,0.3)] active:scale-[0.98] transition-all flex items-center justify-center gap-2" onClick={() => router.push('/vision-board')}>
                LƯU TRÍCH DẪN
                <span className="material-symbols-outlined text-lg">check_circle</span>
</button>
</div>
<div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-red/5 rounded-full blur-3xl pointer-events-none"></div>
<div className="absolute top-40 -left-10 w-32 h-32 bg-brand-red/5 rounded-full blur-3xl pointer-events-none"></div>
</div>

    </>
  );
}
