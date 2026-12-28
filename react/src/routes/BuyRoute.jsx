import { lazy, Suspense } from 'react';

// The buy page's file already shows the voucher before the app starts
// (seo/buyFirstPaint.jsx). main.jsx loads this page's code first, so the app
// takes over in one step; React's lazy() alone would blank the page between.
let Ready = null;
export const loadBuyPage = () =>
  import('@/pages/BuyPage').then((m) => {
    Ready = m.default;
    return m;
  });
const LazyBuyPage = lazy(loadBuyPage);

export default function BuyRoute() {
  if (Ready) return <Ready />;
  return (
    <Suspense fallback={null}>
      <LazyBuyPage />
    </Suspense>
  );
}
