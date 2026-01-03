import { useSelector } from 'react-redux';
import { getWishList } from '../store/slices/wishListSlice';
import { useDispatch } from 'react-redux';
import { getCurrentTab, setCurrentTab } from '../store/slices/activeTabSlice';
function Header() {
    const dispatch = useDispatch();
    const wishList = useSelector(getWishList);
    const activeTab = useSelector(getCurrentTab);
  return (
    <header className="sticky top-0 z-10 bg-white border-b border-gray-200 shadow-sm mb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        <div className="font-bold text-xl text-indigo-600 tracking-tight">Demo Shop</div>
        <nav className="flex space-x-8">
            <button onClick={() => dispatch(setCurrentTab('all'))} className={`py-5 text-sm font-medium transition-all ${activeTab === 'all' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}>
            All Products
            </button>
            <button onClick={() => dispatch(setCurrentTab('favorites'))} className={`py-5 text-sm font-medium transition-all ${activeTab === 'favorites' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}>
            Wishlist ({wishList.length})
            </button>
        </nav>
        </div>
    </header>
  )
}

export default Header