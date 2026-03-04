import { useState, useEffect, useRef } from "react";
import Navbar from "../components/navbar";
import Cart from "../components/cart";
import CategoryTabs from "../components/CategoryTabs";
import ProductGrid from "../components/ProductGrid";

const initialCartItems = [

];

const mockProducts = [
    { id: 'prod-1', name: "Espresso Machine", price: 899.99, category: "Equipment", barcode: "9876543210987", imageUrl: "https://plus.unsplash.com/premium_photo-1762548729781-cf15430fc131?q=80&w=784&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { id: 'prod-2', name: "Single Origin Beans", price: 24.99, category: "Coffee", barcode: "9876543210988" },
    { id: 'prod-3', name: "Travel Mug", price: 18.00, category: "Accessories", barcode: "9876543210989", imageUrl: "https://images.unsplash.com/photo-1763689389840-0afa417e0939?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { id: 'prod-4', name: "Digital Scale", price: 45.50, category: "Equipment", barcode: "9876543210990", imageUrl: "https://images.unsplash.com/photo-1763742150863-1e1ce92195bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { id: 'prod-5', name: "Decaf Coffee Blend", price: 22.99, category: "Coffee", barcode: "9876543210991", imageUrl: "https://plus.unsplash.com/premium_photo-1763306456597-472857742ecb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { id: 'prod-6', name: "Cleaning Brushes", price: 9.99, category: "Accessories", barcode: "9876543210992" },
    { id: 'prod-7', name: "Gooseneck Kettle", price: 120.00, category: "Equipment", barcode: "9876543210993" },
    { id: 'prod-8', name: "Paper Filters", price: 12.00, category: "Accessories", barcode: "9876543210994" },
    { id: 'prod-9', name: "Dark Roast Beans", price: 26.99, category: "Coffee", barcode: "9876543210995" },
    { id: 'prod-10', name: "Coffee Grinder", price: 150.00, category: "Equipment", barcode: "9876543210996" },
    { id: 'prod-11', name: "Milk Frother", price: 40.00, category: "Equipment", barcode: "9876543210997" },
    { id: 'prod-12', name: "Coffee Canister", price: 30.00, category: "Accessories", barcode: "9876543210998" },
    { id: 'prod-13', name: "Light Roast Beans", price: 28.99, category: "Coffee", barcode: "9876543210999" },
    { id: 'prod-14', name: "Espresso Tamper", price: 35.00, category: "Equipment", barcode: "9876543211000" },
    { id: 'prod-15', name: "Coffee Scale", price: 50.00, category: "Equipment", barcode: "9876543211001" },
    { id: 'prod-16', name: "Coffee Book", price: 20.00, category: "Books", barcode: "9876543211002" },
    { id: 'prod-17', name: "Coffee Poster", price: 15.00, category: "Posters", barcode: "9876543211003" },
    { id: 'prod-18', name: "Coffee T-Shirt", price: 25.00, category: "Apparel", barcode: "9876543211004" },
];

const allCategories = ["All", ...new Set(mockProducts.map(p => p.category))];
const TESTING_MODE = false;

function New() {
    const [cartItems, setCartItems] = useState(initialCartItems);
    const [products, setProducts] = useState(mockProducts);
    const [displayedProducts, setDisplayedProducts] = useState(mockProducts);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [isEditMode, setIsEditMode] = useState(false);

    const addItemToCart = (itemToAdd) => {
        if (isEditMode) return;
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === itemToAdd.id);
            if (existingItem) {
                return prevItems.map(item =>
                    item.id === itemToAdd.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevItems, { ...itemToAdd, quantity: 1 }];
        });
    };

    const handleQuantityChange = (itemId, change) => {
        setCartItems(prevItems => prevItems.map(item => {
            if (item.id === itemId) {
                const newQuantity = item.quantity + change;
                return { ...item, quantity: newQuantity > 0 ? newQuantity : 1 };
            }
            return item;
        }).filter(item => item.quantity > 0));
    };

    const handleDeleteItem = (itemId) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
    };

    const handleClearCart = () => {
        setCartItems([]);
    };

    const handleCategorySelect = (category) => {
        setSelectedCategory(category);
        if (category === "All") {
            setDisplayedProducts(products);
        } else {
            setDisplayedProducts(products.filter(p => p.category === category));
        }
    };

    const [barcode, setBarcode] = useState('');
    const barcodeInputRef = useRef(null);
    const typingTimer = useRef(null);

    // Focus on the barcode input field whenever the component mounts or updates
    useEffect(() => {
        barcodeInputRef.current.focus();
    }, []);

    const handleBarcodeScan = (e) => {
        const input = e.target.value;
        setBarcode(input);

        if (TESTING_MODE) {
            const product = products.find(p => p.barcode === input);
            if (product) {
                addItemToCart(product);
                setBarcode('');
            }
            return;
        }

        // Differentiate between barcode scanner and manual typing
        clearTimeout(typingTimer.current);
        typingTimer.current = setTimeout(() => {
            // If the input is cleared after a short time, it's likely a finished scan
            const product = products.find(p => p.barcode === input);
            if (product) {
                addItemToCart(product);
            }
            setBarcode('');
        }, 100); // Adjust timeout as needed for scanner speed
    };


    const handleDragEnd = (result) => {
        if (!result.destination) return;

        const items = Array.from(displayedProducts);
        const [reorderedItem] = items.splice(result.source.index, 1);
        items.splice(result.destination.index, 0, reorderedItem);

        setDisplayedProducts(items);

        if (selectedCategory === "All") {
            setProducts(items);
        } else {
            const newProducts = products.filter(p => p.category !== selectedCategory);
            const firstIndex = products.findIndex(p => p.category === selectedCategory);
            if (firstIndex !== -1) {
                newProducts.splice(firstIndex, 0, ...items);
            }
            setProducts(newProducts);
        }
    };

    return (
        <>
            <Navbar />
            <input
                ref={barcodeInputRef}
                type="text"
                value={barcode}
                onChange={handleBarcodeScan}
                onBlur={() => barcodeInputRef.current.focus()}
                className="absolute"
                style={{ top: '-9999px', left: '-9999px' }}
            />
            <div className="h-screen w-full pt-10 flex justify-between align-start bg-gray-100">
                <div className="flex-grow p-6">
                    <div className="flex flex-col h-full">
                        <CategoryTabs
                            categories={allCategories}
                            selectedCategory={selectedCategory}
                            onSelectCategory={handleCategorySelect}
                            isEditMode={isEditMode}
                            onEditModeChange={setIsEditMode}
                        />
                        <div className="flex-grow mt-4 overflow-y-auto">
                            <ProductGrid
                                products={displayedProducts}
                                onProductClick={addItemToCart}
                                onDragEnd={handleDragEnd}
                                isEditMode={isEditMode}
                            />
                        </div>
                    </div>
                </div>
                <div className="bg-white min-w-[24rem] w-[24rem] flex flex-col justify-start align-center shadow-lg">
                    <Cart
                        items={cartItems}
                        onQuantityChange={handleQuantityChange}
                        onDeleteItem={handleDeleteItem}
                        onClearCart={handleClearCart}
                    />
                </div>
            </div>
        </>
    )
}


export default New;