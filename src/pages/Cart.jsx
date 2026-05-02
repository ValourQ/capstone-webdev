import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQty,
    decreaseQty,
  } = useContext(CartContext);

  const [showForm, setShowForm] = useState(false);
  const [placed, setPlaced] = useState(false);

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-4xl mx-auto p-6 text-black dark:text-black">
      <h1 className="text-2xl font-bold mb-6">Cart</h1>

      {cartItems.length === 0 ? (
        <div className="p-6 rounded-xl shadow bg-white dark:bg-gray-200 text-center">
          <p className="text-xl font-semibold">
            Your cart is empty!
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-4 rounded-lg shadow bg-white dark:bg-gray-200"
              >
                <div className="w-20 h-20 flex items-center justify-center bg-gray-100 rounded">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-sm">
                    {item.title}
                  </h3>
                  <p className="font-bold text-lg">
                    ₹ {item.price}
                  </p>

                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="px-2 bg-gray-300 rounded"
                    >
                      -
                    </button>

                    <span className="font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increaseQty(item.id)}
                      className="px-2 bg-gray-300 rounded"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="px-3 py-1 bg-red-500 text-white rounded"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 rounded-lg shadow bg-white dark:bg-gray-200">
            <h2 className="text-xl font-semibold mb-3">
              Total: ₹ {total}
            </h2>

            <button
              onClick={() => setShowForm(true)}
              className="w-full py-2 bg-blue-600 text-white rounded"
            >
              Checkout
            </button>
          </div>
        </>
      )}

      {showForm && !placed && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setPlaced(true);
          }}
          className="mt-6 p-4 rounded-lg shadow bg-white dark:bg-gray-200 space-y-3"
        >
          <input
            type="text"
            placeholder="Name"
            required
            className="w-full p-2 border rounded"
          />

          <input
            type="email"
            placeholder="Email"
            required
            className="w-full p-2 border rounded"
          />

          <textarea
            placeholder="Address"
            required
            className="w-full p-2 border rounded"
          />

          <div className="flex gap-4">
            <label>
              <input type="radio" name="pay" required /> Card
            </label>
            <label>
              <input type="radio" name="pay" /> UPI
            </label>
            <label>
              <input type="radio" name="pay" /> Cash
            </label>
          </div>

          <label>
            <input type="checkbox" required /> Confirm
          </label>

          <button
            type="submit"
            className="w-full py-2 bg-green-600 text-white rounded"
          >
            Place Order
          </button>
        </form>
      )}

      {placed && (
        <h2 className="mt-6 text-green-600 font-semibold">
          Order placed successfully
        </h2>
      )}
    </div>
  );
}

export default Cart;