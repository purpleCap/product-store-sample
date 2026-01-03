import { Provider } from "react-redux";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import ProductScreen from "./screen/ProductScreen";
import { store } from "./store";
import ProductDetailsScreen from "./screen/ProductDetailsScreen";
import Wrapper from "./components/Wrapper";

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route element={<Wrapper />}>
            <Route path="/" element={<ProductScreen />} />
            <Route path="/product/:id" element={<ProductDetailsScreen />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;