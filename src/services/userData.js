
import api from "./api"

export const getUserData = async (userId) => {
  const [cartResponse, wishlistResponse] = await Promise.all([
    api.get("/carts", {
      params: { userId },
    }),

    api.get("/wishlists", {
      params: { userId },
    }),
  ]);

  return {
    cart: cartResponse.data.flatMap(
      (record) => record.items || []
    ),

    wishlist: wishlistResponse.data.flatMap(
      (record) => record.items || []
    ),
  };
};

const saveUserItems = async (endpoint, userId, items) => {
  const response = await api.get(`/${endpoint}`, {
    params: { userId },
  });

  const records = response.data;

  if (records.length > 0) {
    const firstRecord = records[0];

    await api.patch(`/${endpoint}/${firstRecord.id}`, {
      items,
    });

    await Promise.all(
      records.slice(1).map((record) =>
        api.delete(`/${endpoint}/${record.id}`)
      )
    );
  } else {
    await api.post(`/${endpoint}`, {
      userId,
      items,
    });
  }
};

export const saveCart = (userId, cart) => {
  return saveUserItems("carts", userId, cart);
};

export const saveWishlist = (userId, wishlist) => {
  return saveUserItems("wishlists", userId, wishlist);
};
