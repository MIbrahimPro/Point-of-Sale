import React, { useMemo } from 'react';
import { ShoppingCart, Tag, ReceiptText, Banknote, MinusCircle, PlusCircle, Trash2, X } from 'lucide-react';

const GST_RATE_PERCENT = 5;
const initialDiscount = 10.00;
const initialFee = 2.50;

const Cart = ({
    items = [],
    onQuantityChange,
    onDeleteItem,
    onClearCart
}) => {
    const discountAmount = initialDiscount;
    const additionalFee = initialFee;

    const { subtotal, preTaxTotal, gstAmount, total } = useMemo(() => {
        const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const preTaxTotal = subtotal - discountAmount + additionalFee;
        const gstAmount = preTaxTotal * (GST_RATE_PERCENT / 100);
        const total = preTaxTotal + gstAmount;

        return {
            subtotal: parseFloat(subtotal.toFixed(2)),
            preTaxTotal: parseFloat(preTaxTotal.toFixed(2)),
            gstAmount: parseFloat(gstAmount.toFixed(2)),
            total: parseFloat(total.toFixed(2)),
        };
    }, [items, discountAmount, additionalFee]);

    return (
        <div className="w-full h-full flex flex-col bg-gray-100 shadow-md overflow-hidden">

            <div className="overflow-y-auto flex-grow">
                <table className="w-full divide-y divide-gray-200 table-fixed">
                    <thead className="bg-gray-800 sticky top-0 z-5">
                        <tr>
                            <th className="px-3 py-2 text-left text-xs font-medium text-white uppercase tracking-wider">Item</th>
                            <th className="px-3 py-2 text-center text-xs font-medium text-white uppercase tracking-wider w-24">Qty</th>
                            <th className="px-3 py-2 text-right text-xs font-medium text-white uppercase tracking-wider w-20">Price</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {items.map((item, index) => (
                            <tr key={item.id} className={index % 2 === 0 ? 'bg-white hover:bg-gray-70' : 'bg-gray-50 hover:bg-gray-130'}>
                                <td className="px-3 py-2">
                                    <div className="flex items-start justify-between space-x-2">
                                        <div className="flex items-start space-x-2 min-w-0 flex-grow">
                                            <img className="h-8 w-8 rounded-md object-cover shadow-sm flex-shrink-0 mt-1" src={item.imageUrl || `https://placehold.co/80x80/d9d9d9/333333?text=${encodeURIComponent(item.name)}`} alt={item.name} onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/80x80/d9d9d9/333333?text=${encodeURIComponent(item.name)}`; }} />
                                            <div className="text-xs font-medium text-gray-800 break-words pt-1 min-w-0">{item.name}</div>
                                        </div>
                                        <button
                                            onClick={() => onDeleteItem(item.id)}
                                            className="text-red-700 hover:text-red-800 p-0.5 mt-1 rounded-full hover:bg-red-100 transition duration-150 flex-shrink-0"
                                            aria-label="Remove item"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                                <td className="px-3 py-2 text-center w-24">
                                    <div className="flex items-center justify-center space-x-1">
                                        <button
                                            onClick={() => onQuantityChange(item.id, -1)}
                                            className="text-gray-500 hover:text-gray-700 p-0.5 rounded-full hover:bg-gray-100 transition duration-150"
                                            aria-label="Decrease quantity"
                                        >
                                            <MinusCircle size={16} />
                                        </button>
                                        <span className="text-xs font-semibold w-5 text-center text-gray-900">{item.quantity}</span>
                                        <button
                                            onClick={() => onQuantityChange(item.id, 1)}
                                            className="text-gray-500 hover:text-gray-700 p-0.5 rounded-full hover:bg-gray-100 transition duration-150"
                                            aria-label="Increase quantity"
                                        >
                                            <PlusCircle size={16} />
                                        </button>
                                    </div>
                                </td>
                                <td className="px-3 py-2 text-right text-xs font-bold text-gray-900 w-20">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-200 flex-shrink-0">
                <div className="flex justify-between items-center mb-3">
                    <h3 className="text-sm font-semibold text-gray-800 flex items-center space-x-2">
                        <ReceiptText size={18} className="text-gray-500" />
                        <span>Order Summary</span>
                    </h3>
                    {items.length > 0 && (
                        <button
                            onClick={onClearCart}
                            className="text-xs text-red-700 hover:text-red-800 font-medium flex items-center space-x-1"
                            aria-label="Clear cart"
                        >
                            <Trash2 size={14} />
                            <span>Clear Cart</span>
                        </button>
                    )}
                </div>

                <div className={`flex justify-between items-center py-1`}>
                    <div className="flex items-center space-x-2">
                        <span className={`text-xs`}>Subtotal</span>
                    </div>
                    <span className={`text-xs font-medium text-gray-700`}>
                        ${(subtotal).toFixed(2)}
                    </span>
                </div>

                <div className={`flex justify-between items-center py-1`}>
                    <div className="flex items-center space-x-2">
                        <Tag size={16} className={'text-red-700'} />
                        <span className={`text-xs`}>Discount</span>
                    </div>
                    <span className={`text-xs font-medium text-red-700`}>
                        - ${(Math.abs(discountAmount)).toFixed(2)}
                    </span>
                </div>

                <div className={`flex justify-between items-center py-1`}>
                    <div className="flex items-center space-x-2">
                        <Banknote size={16} className={'text-gray-700'} />
                        <span className={`text-xs`}>Additional Fee (Service)</span>
                    </div>
                    <span className={`text-xs font-medium text-gray-700`}>
                        ${(additionalFee).toFixed(2)}
                    </span>
                </div>

                <div className="h-px bg-gray-200 my-2"></div>

                <div className={`flex justify-between items-center py-1`}>
                    <div className="flex items-center space-x-2">
                        <span className={`text-xs`}>GST ({GST_RATE_PERCENT}%)</span>
                    </div>
                    <span className={`text-xs font-medium text-gray-700`}>
                        ${(gstAmount).toFixed(2)}
                    </span>
                </div>

                <div className={`flex justify-between items-center py-2 border-t-2 border-gray-300 pt-3 mt-1`}>
                    <div className="flex items-center space-x-2">
                        <ShoppingCart size={18} className={'text-green-700'} />
                        <span className={`font-semibold text-sm`}>Total Amount Due</span>
                    </div>
                    <span className={`font-bold text-lg text-green-700`}>
                        ${(total).toFixed(2)}
                    </span>
                </div>

                <button
                    className="w-full mt-4 py-2 px-3 bg-gray-800 text-white font-semibold text-sm rounded-lg shadow-md hover:bg-gray-800 transition duration-200 focus:outline-none focus:ring-4 focus:ring-gray-300"
                    onClick={() => console.log('Processing transaction for $', total.toFixed(2))}
                >
                    Print Receipt (${total.toFixed(2)})
                </button>
            </div>
        </div>
    );
};

export default Cart;