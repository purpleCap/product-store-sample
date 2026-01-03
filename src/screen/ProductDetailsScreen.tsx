import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { getAllProducts } from '../store/slices/productsSlice';
import { addWishListItem, removeWishListItem, getWishList } from '../store/slices/wishListSlice';

const ProductDetailsScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Find the product in Redux using the ID from the URL
  const product = useSelector(getAllProducts).find(p => p.id === Number(id));
  const wishList = useSelector(getWishList);

  if (!product) {
    return (
      <div className="h-screen flex flex-col items-center justify-center">
        <p className="text-gray-500 mb-4">Product not found</p>
        <button onClick={() => navigate('/')} className="text-indigo-600 font-bold">Go Back Home</button>
      </div>
    );
  }

  const isFavorite = wishList.some((item) => item.id === product.id);

  return (
    <div className="max-w-6xl mx-auto p-6">
       <button onClick={() => navigate(-1)} className="mb-6 flex items-center gap-2 text-gray-500">
         ← Back
       </button>
       
       <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-8 rounded-3xl shadow-sm">
          <div className="aspect-square flex items-center justify-center bg-gray-50 rounded-2xl p-10">
            <img src={product.image} alt={product.title} className="max-h-full mix-blend-multiply" />
          </div>
          
          <div>
            <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
            <p className="text-2xl text-indigo-600 font-light mb-6">${product.price}</p>
            <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>
            
            <div className="flex gap-4">
              <button className="flex-1 bg-gray-900 text-white py-4 rounded-xl font-bold">Add to Cart</button>
              <button 
                onClick={() => isFavorite ? dispatch(removeWishListItem(product)) : dispatch(addWishListItem(product))}
                className={`p-4 border rounded-xl ${isFavorite ? 'bg-red-50 border-red-200 text-red-500' : ''}`}
              >
                ♥
              </button>
            </div>
          </div>
       </div>
    </div>
  );
};

export default ProductDetailsScreen;