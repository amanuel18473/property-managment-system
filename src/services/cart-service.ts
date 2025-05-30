import axiosInstance from "@/lib/axios-instance";
import { handleServiceError, ServiceErrorResponse } from "@/lib/error-handler";
import { CartResponse } from "@/types/cart.type";

export async function getCartItems(): Promise<
  CartResponse | ServiceErrorResponse
> {
  try {
    const response = await axiosInstance.get<CartResponse>("/carts");

    if (!response.data.data?.items || response.data.data.items.length === 0) {
      return {
        success: true,
        message: "Your cart is empty",
        data: {
          ...response.data.data,
          items: [],
          subtotal: 0,
          tax: 0,
          total: 0,
        },
      };
    }

    return {
      success: true,
      message: response.data.message || "Cart items fetched successfully",
      data: response.data.data,
    };
  } catch (error: unknown) {
    return handleServiceError(error, "fetching cart items");
  }
}

export async function addToCart(
  productId: string,
  quantity: number
): Promise<CartResponse | ServiceErrorResponse> {
  try {
    const response = await axiosInstance.post<CartResponse>("/carts", {
      productId,
      quantity,
    });

    return {
      success: true,
      message: response.data.message || "Item added to cart",
      data: response.data.data,
    };
  } catch (error: unknown) {
    return handleServiceError(error, "adding item to cart");
  }
}

export async function updateCartItem(
  itemId: string,
  quantity: number
): Promise<CartResponse | ServiceErrorResponse> {
  try {
    const response = await axiosInstance.put<CartResponse>(`/carts/${itemId}`, {
      quantity,
    });

    return {
      success: true,
      message: response.data.message || "Cart item updated",
      data: response.data.data,
    };
  } catch (error: unknown) {
    return handleServiceError(error, "updating cart item");
  }
}

export async function removeCartItem(
  itemId: string
): Promise<CartResponse | ServiceErrorResponse> {
  try {
    const response = await axiosInstance.delete<CartResponse>(
      `/carts/${itemId}`
    );

    return {
      success: true,
      message: response.data.message || "Item removed from cart",
      data: response.data.data,
    };
  } catch (error: unknown) {
    return handleServiceError(error, "removing cart item");
  }
}

export async function clearCart(): Promise<
  CartResponse | ServiceErrorResponse
> {
  try {
    const response = await axiosInstance.delete<CartResponse>("/carts");

    return {
      success: true,
      message: response.data.message || "Cart cleared successfully",
      data: response.data.data,
    };
  } catch (error: unknown) {
    return handleServiceError(error, "clearing cart");
  }
}
