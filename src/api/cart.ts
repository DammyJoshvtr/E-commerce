import type { Product } from "../types/products";

const MOCK_CART_DATABASE: string = "http://localhost:3001/cart"

export async function addToCart(product: Product) {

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

  // otherwise add to Cart
  const addResponse = await fetch(`${MOCK_CART_DATABASE}`, {
    method: "POST",
    headers: {
      "content-type": "application/json"
      
    },
    body: JSON.stringify({
      productId: product.id,
      name: product.name,
      type: product.type,
      picture: product.picture,
      price: product.price,
      quantity: 1,
    })
  })

  if(!addResponse.ok) {
    throw new Error('Something went wrong, Could not add product')
  }

  return await addResponse.json();

}

export async function getCartItems() {
  const response = await fetch(MOCK_CART_DATABASE);

  if (!response.ok) {
    throw new Error("Something went wrong, could not retrieve cart items");
  }

  return await response.json();
}