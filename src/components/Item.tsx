import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  addWishListItem,
  getWishList,
  removeWishListItem,
} from "../store/slices/wishListSlice";
import type { Product } from "../store/slices/productsSlice";

function Item({ product }: { product: Product }) {
  const dispatch = useDispatch<any>();
  const navigate = useNavigate();
  const wishList = useSelector(getWishList);

  const isFavorite = (id: number) => wishList.some((item) => item.id === id);
  const handleToggleFavorite = (product: Product) => {
    if (isFavorite(product.id)) {
      dispatch(removeWishListItem(product));
    } else {
      dispatch(addWishListItem(product));
    }
  };
  return (
    <div
      key={product.id}
      className="bg-white rounded-xl border p-4 shadow-sm flex flex-col border-indigo-500"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <div className="relative aspect-square mb-4">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain"
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleToggleFavorite(product);
          }}
          className="absolute top-0 right-0 p-2"
        >
          <svg
            className={`h-6 w-6 ${
              isFavorite(product.id)
                ? "text-red-500 fill-current"
                : "text-gray-300"
            }`}
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>
      <h3 className="font-bold line-clamp-1">{product.title}</h3>
      <p className="text-gray-500 text-sm flex-1 line-clamp-2 mt-1">
        {product.description}
      </p>
      <div className="mt-4 flex justify-between items-center">
        <span className="font-bold text-lg">${product.price}</span>
        <span className="text-xs text-gray-400">{product.category}</span>
      </div>
    </div>
  );
}

export default Item;
