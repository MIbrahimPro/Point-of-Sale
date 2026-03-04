import React from 'react';
import { Switch } from '@radix-ui/themes';

const CategoryTabs = ({
    categories,
    selectedCategory,
    onSelectCategory,
    isEditMode,
    onEditModeChange,
}) => {
    return (
        <div className="flex items-center justify-between border-b border-gray-200">
            <div className="flex items-center overflow-x-auto">
                {categories.map(category => (
                    <button
                        key={category}
                        onClick={() => onSelectCategory(category)}
                        className={`px-4 py-2 text-sm font-medium transition-colors duration-150 flex-shrink-0
                        ${selectedCategory === category
                                ? 'border-b-2 border-gray-800 text-gray-800'
                                : 'text-gray-500 hover:text-gray-700'
                            }
                    `}
                    >
                        {category}
                    </button>
                ))}
            </div>
            <div className="flex items-center space-x-2 pr-4">
                <span className="text-sm font-medium text-gray-700">{isEditMode ? 'Edit Mode' : 'Cart Mode'}</span>
                <Switch checked={isEditMode} onCheckedChange={onEditModeChange} />
            </div>
        </div>
    );
};

export default CategoryTabs;