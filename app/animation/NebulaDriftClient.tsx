'use client';

import dynamic from 'next/dynamic';

const NebulaDrift = dynamic(() => import('./NebulaDrift'), { ssr: false });

export default function NebulaDriftClient() {
  return <NebulaDrift />;
}
