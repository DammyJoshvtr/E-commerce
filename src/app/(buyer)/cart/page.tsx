
"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";

import CheckoutCard from "@/src/components/cards/buyerCards/CheckoutCard";
import useFetch from "@/src/hooks/useFetch";
import { getCartItems } from "@/src/api/cart";

import type { CartCard } from "@/src/types/cart";

const Checkout = () => {
  const { data, loading, error } = useFetch(getCartItems);

  const ITEMS = data ?? [];

  const router = useRouter();

  const goBack = () => router.back();

  return (
    <main className="mx-4 my-4">
      <button onClick={goBack} className="backLink">
        <ChevronLeft size={20} />
        <span>Back</span>
      </button>

      <h2 className="checkoutTitle">Your Cart</h2>

      <div className="mt-6">
        {loading ? (
          <h2>Loading...</h2>
        ) : error ? (
          <h2>Could not Fetch Cart Items: {error}</h2>
        ) : ITEMS.length > 0 ? (
          ITEMS.map((item: CartCard) => (
            <CheckoutCard {...item} key={item.id} />
          ))
        ) : (
          <div>Your cart is empty.</div>
        )}
      </div>
    </main>
  );
};

export default Checkout;
