import { Suspense } from "react";
import ShopPage from "./shop-content";

export default function Shop() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ShopPage />
    </Suspense>
  );
}
