import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import Home from "./pages/Home.jsx"
import NotFound from "./pages/NotFound.jsx"
import SignUp from "./pages/SignUp.jsx"
import New from "./pages/New.jsx"
import Products from './pages/Products.jsx'
import Login from './pages/Login.jsx'

function App() {

    return (
        <>
            <div className='font-intert min-h-screen w-full relative'>
                <Router>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/products" element={<Products />} />
                        <Route path="/new-order" element={<New />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/new-acc" element={<SignUp />} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </Router>
            </div>
        </>
    )
}

export default App
