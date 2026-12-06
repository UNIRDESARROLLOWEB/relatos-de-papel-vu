import {BrowserRouter, Route, Routes} from "react-router-dom";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import {AuthProvider} from "./context/AuthContext";
import {CartProvider} from "./context/CartContext";
import BookDetailPage from "./pages/BookDetailPage";
import BooksPage from "./pages/BooksPage";
import CheckoutPage from "./pages/CheckoutPage";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import NewReleasesPage from "./pages/NewReleasesPage";
import NotFoundPage from "./pages/NotFoundPage";
import OffersPage from "./pages/OffersPage";
import ProfilePage from "./pages/ProfilePage";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

export default function App() {
    return (
        <AuthProvider>
            <CartProvider>
                <BrowserRouter>
                    <Navbar/>
                    <CartDrawer/>
                    <Routes>
                        <Route path="/" element={<LandingPage/>}/>
                        <Route path="/books" element={<BooksPage/>}/>
                        <Route path="/books/:id" element={<BookDetailPage/>}/>
                        <Route path="/offers" element={<OffersPage/>}/>
                        <Route path="/new" element={<NewReleasesPage/>}/>
                        <Route path="/login" element={<LoginPage/>}/>
                        <Route path="*" element={<NotFoundPage/>}/>
                        <Route element={<ProtectedRoute/>}>
                            <Route path="/profile" element={<ProfilePage/>}/>
                            <Route path="/checkout" element={<CheckoutPage/>}/>
                        </Route>
                    </Routes>
                    <Footer/>
                </BrowserRouter>
            </CartProvider>
        </AuthProvider>
    );
}