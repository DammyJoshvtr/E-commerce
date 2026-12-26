import type { Product } from "../types/products";

export async function addToCart(product: Product) {
  const MOCK_CART_DATABASE: string = "localhost:3001/cart"

  const response = await fetch(
    `${MOCK_CART_DATABASE}?productId=${product.id}`
  );

  if(!response.ok) {
    throw new Error("Something went wrong, couldn't check  cart")
  }


  const existingItems = await response.json()

  // checking if item is in the cart

  if (existingItems.length > 0) {
    const existingItem = existingItems[0]
  

    const updateResponse = await fetch(`${MOCK_CART_DATABASE}/${existingItem.id}`, 
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          quantity: existingItem.quantity + 1,
        })
      }
    );

    if (!updateResponse.ok) {
      throw new Error("Something went wrong, could not update cart")
    }

    return await updateResponse.json()
  }

}