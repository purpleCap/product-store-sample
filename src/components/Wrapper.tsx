import Header from "./Header";
import { Outlet } from "react-router-dom";
import ProductFilters from "./ProductFilters";
import { useMemo, useState } from "react";
import { getAllProducts } from "../store/slices/productsSlice";
import { useSelector } from "react-redux";
import useDebounce from "../hook/useDebounce";
import { getCurrentTab } from "../store/slices/activeTabSlice";
import { getWishList } from "../store/slices/wishListSlice";

type SortOption = "none" | "asc" | "desc";

function Wrapper() {
  const productsList = useSelector(getAllProducts);
  const wishList = useSelector(getWishList);

  const categories = useMemo(() => {
    const set = new Set<string>(productsList.map((p) => p.category));
    return ["all", ...Array.from(set)];
  }, [productsList]);

  const activeTab = useSelector(getCurrentTab);

  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 300);
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [sortOrder, setSortOrder] = useState<SortOption>("none");

  const displaySource = activeTab === "all" ? productsList : wishList;

  const filteredProducts = useMemo(() => {
    let arr = displaySource.slice();

    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase();
      arr = arr.filter((p) => p.title.toLowerCase().includes(q));
    }

    if (categoryFilter !== "all") {
      arr = arr.filter((p) => p.category === categoryFilter);
    }

    if (sortOrder === "asc") {
      arr = arr.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "desc") {
      arr = arr.sort((a, b) => b.price - a.price);
    }

    return arr;
  }, [displaySource, debouncedSearch, categoryFilter, sortOrder]);

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50 text-gray-500 font-sans">
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 py-4">
            {/* LEFT SIDE: SEPARATE FILTERS COMPONENT */}
            <ProductFilters
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              categoryFilter={categoryFilter}
              setCategoryFilter={setCategoryFilter}
              categories={categories}
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
            />

            {/* RIGHT SIDE: PRODUCT GRID */}
            <Outlet
              context={{ filteredProducts, setCategoryFilter, setSearchTerm }}
            />
          </div>
        </main>
      </div>
    </>
  );
}

export default Wrapper;
