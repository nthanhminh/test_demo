'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to onboard screen on load
    router.push('/onboard');
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#A3080C] to-[#D71921]">
      <div className="text-white text-xl">Loading...</div>
    </div>
  );
}
