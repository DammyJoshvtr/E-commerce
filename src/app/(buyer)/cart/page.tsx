"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

import CheckoutCard from "@/src/components/cards/buyerCards/CheckoutCard";
import { ChevronLeft } from "lucide-react";

const Checkout = () => {
  const router = useRouter();

  const goback = () => router.back();

  return (
    <main className="mx-4 my-4">
      <button onClick={goback} className="backLink">
        <ChevronLeft size={20} />
        <span>Back</span>
      </button>

      <div className="mt-6">
        <CheckoutCard />
      </div>
    </main>
  );
};

export default Checkout;
