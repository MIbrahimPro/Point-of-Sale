import React from 'react';
import { Grip } from 'lucide-react';

const ProductCard = ({ product, isEditMode, ...props }) => {
    const cardClasses = `bg-white rounded-lg shadow-sm p-3 flex flex-col items-center justify-center text-center transition-shadow duration-150 relative ${isEditMode ? 'cursor-grab' : 'cursor-pointer hover:shadow-md'
        }`;

    return (
        <div {...props} className={cardClasses}>
            {isEditMode && (
                <div className="absolute inset-0 bg-gray-700 opacity-50 flex items-center justify-center rounded-lg">
                    <Grip className="text-white" size={32} />
                </div>
            )}
            <div className="w-full h-24 bg-gray-100 rounded-md flex items-center justify-center mb-3 overflow-hidden">
                {product.imageUrl ? (
                    <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
                ) : (
                    <img src={`https://placehold.co/80x80/808080/ffffff?text=${product.name}`} alt={product.name} className="h-full w-full object-cover" />
                )}
            </div>
            <p className="text-xs font-semibold text-gray-800 break-words">{product.name}</p>
            <p className="text-xs text-gray-500 mt-1">${product.price.toFixed(2)}</p>
        </div>
    );
};

export default ProductCard;