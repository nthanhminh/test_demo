'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function OnboardPage() {
  const router = useRouter();

  useEffect(() => {
    // Auto-redirect after 2 seconds to "Vao la co uu dai" page
    const timer = setTimeout(() => {
      router.push('/vao-la-co-uu-dai');
    }, 2000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <>
      <style jsx global>{`
        body {
            min-height: max(884px, 100dvh);
        }
      `}</style>
      <body className="bg-polarize-red font-display overflow-hidden h-screen w-full relative">
        <div className="fixed top-0 left-0 w-full h-12 flex items-center justify-between px-8 z-50">
          <div className="text-white font-semibold text-sm">9:41</div>
          <div className="flex items-center gap-1.5 text-white">
            <span className="material-symbols-outlined text-[18px]">signal_cellular_4_bar</span>
            <span className="material-symbols-outlined text-[18px]">wifi</span>
            <span className="material-symbols-outlined text-[20px]">battery_full</span>
          </div>
        </div>
        <div className="absolute inset-0 shimmer-overlay pointer-events-none"></div>
        <div className="sparkle w-1 h-1 top-[15%] left-[15%]"></div>
        <div className="sparkle w-2 h-2 top-[25%] right-[10%]"></div>
        <div className="sparkle w-1.5 h-1.5 top-[45%] left-[8%]"></div>
        <div className="sparkle w-1 h-1 top-[60%] right-[15%]"></div>
        <div className="sparkle w-2 h-2 bottom-[20%] left-[20%]"></div>
        <div className="sparkle w-1.5 h-1.5 bottom-[35%] right-[25%]"></div>
        <div className="sparkle w-1 h-1 top-[10%] right-[40%]"></div>
        <div className="sparkle w-1.5 h-1.5 top-[80%] right-[45%]"></div>
        <div className="relative flex h-full w-full flex-col items-center justify-center">
          <div className="flex flex-col items-center justify-center grow">
            <div className="relative flex flex-col items-center">
              <div className="absolute inset-0 bg-white/10 blur-3xl rounded-full scale-150"></div>
              <div className="mb-6 relative">
                <span className="material-symbols-outlined text-white text-[130px] font-light drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">loyalty</span>
              </div>
              <div className="flex flex-col items-center relative">
                <h1 className="text-4xl font-extrabold tracking-tight text-white uppercase drop-shadow-md">
                  DI ĐỘNG VIỆT
                </h1>
                <div className="mt-3 flex items-center gap-3">
                  <div className="h-[1.5px] w-8 bg-white/50"></div>
                  <p className="text-[13px] tracking-[0.5em] font-bold text-white uppercase drop-shadow-sm">Loyalty</p>
                  <div className="h-[1.5px] w-8 bg-white/50"></div>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full max-w-[200px] px-4 pb-24">
            <div className="flex flex-col gap-5">
              <div className="h-1.5 w-full rounded-full bg-white/20 overflow-hidden backdrop-blur-sm">
                <div className="h-full rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]" style={{ width: '45%' }}></div>
              </div>
              <div className="flex justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)]"></div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-white/40 rounded-full"></div>
        </div>
        <div className="fixed top-[-10%] left-[-10%] w-[70%] h-[70%] bg-white/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="fixed bottom-[-5%] right-[-5%] w-[50%] h-[50%] bg-white/5 rounded-full blur-[100px] pointer-events-none"></div>

      </body>
    </>
  );
}
