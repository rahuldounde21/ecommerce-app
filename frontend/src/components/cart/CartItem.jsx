import React, { useState } from "react";
import { useCart } from "../../context/CartContext";
import { FiTrash2 } from "react-icons/fi";

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const [quantity, setQuantity] = useState(item.quantity);

  const handleQuantityChange = async (e) => {
    const newQuantity = parseInt(e.target.value);
    if (newQuantity > 0) {
      setQuantity(newQuantity);
      await updateQuantity(item._id, newQuantity);
    }
  };

  const handleRemove = async () => {
    await removeFromCart(item._id);
  };

  return (
    <div className="flex items-center py-4 border-b last:border-b-0">
      <div className="flex-1">
        <h3 className="text-lg font-semibold">{item.product.name}</h3>
        <p className="text-gray-600">${item.product.price.toFixed(2)}</p>
      </div>
      
      <div className="flex items-center space-x-4">
        <select
          value={quantity}
          onChange={handleQuantityChange}
          className="border rounded-md px-2 py-1"
        >
          {[...Array(10).keys()].map(num => (
            <option key={num + 1} value={num + 1}>
              {num + 1}
            </option>
          ))}
        </select>
        
        <button
          onClick={handleRemove}
          className="text-red-600 hover:text-red-800"
        >
          <FiTrash2 className="text-xl" />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
