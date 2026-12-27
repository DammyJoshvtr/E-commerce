import type { Product } from "../types/products";

const MOCK_CART_DATABASE = "http://localhost:3001/cart";

export async function addToCart(product: Product) {
  // Get all cart items
  const response = await fetch(MOCK_CART_DATABASE);

  if (!response.ok) {
    throw new Error("Something went wrong, couldn't check cart");
  }

  const existingItems = await response.json();

  // Find the product in the cart
  const existingItem = existingItems.find(
    (item: any) => Number(item.productId) === product.id
  );

  // If it exists, increase its quantity
  if (existingItem) {
    const updateResponse = await fetch(
      `${MOCK_CART_DATABASE}/${existingItem.id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          quantity: existingItem.quantity + 1,
        }),
      }
    );

    if (!updateResponse.ok) {
      throw new Error("Could not update cart");
    }

    return await updateResponse.json();
  }

  // Otherwise, add a new item
  const addResponse = await fetch(MOCK_CART_DATABASE, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      productId: product.id,
      name: product.name,
      type: product.type,
      picture: product.picture,
      price: product.price,
      quantity: 1,
    }),
  });

  if (!addResponse.ok) {
    throw new Error("Could not add product");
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