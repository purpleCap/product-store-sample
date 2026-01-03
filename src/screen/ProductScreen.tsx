import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchProductsData,
  getProductLoadingState,
  type Product,
} from '../store/slices/productsSlice';
import Item from '../components/Item';
import { getCurrentTab } from '../store/slices/activeTabSlice';
import { useOutletContext } from 'react-router-dom';

interface ProductContextType {
  filteredProducts: Product[];
  setCategoryFilter: (category: string) => void;
  setSearchTerm: (term: string) => void;
}

const ProductScreen: React.FC = () => {
  const {filteredProducts, setCategoryFilter, setSearchTerm} = useOutletContext<ProductContextType>();

  const dispatch = useDispatch<any>();

  const isLoading = useSelector(getProductLoadingState);

 const activeTab = useSelector(getCurrentTab);

  useEffect(() => {
    dispatch(fetchProductsData());
  }, [dispatch]);

 

  if (isLoading) return <div className="p-10 text-center">Loading...</div>;

  return (

          <section className="flex-1">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 capitalize">{activeTab} Products</h2>
                <p className="text-gray-500 text-sm mt-1">Showing {filteredProducts.length} items</p>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredProducts.map((product: Product) => (
                  <Item key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100">
                <p className="text-gray-400 font-medium">No items match your criteria.</p>
                <button 
                  onClick={() => {setSearchTerm(''); setCategoryFilter('all');}}
                  className="mt-4 text-indigo-600 text-sm font-bold hover:underline"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </section>
  );
};

export default ProductScreen;