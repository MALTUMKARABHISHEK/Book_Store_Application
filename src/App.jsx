import {BrowserRouter,Routes,Route,Navigate} from "react-router";

import Home from "./Components/Home";
import BookDetails from "./Components/BookDetails";
import BookList from "./Components/BookList";
import Cart from "./Components/Cart";
import Checkout from "./Components/Checkout";
import NotFound from "./Components/NotFound";

import "./App.css";

const App= () =>{
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<BookList />} />
        <Route path="/book_details/:id" element={<BookDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/notfound" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/notfound" />} />

      </Routes>
      </BrowserRouter>
    </div>
  );

};

export default App;