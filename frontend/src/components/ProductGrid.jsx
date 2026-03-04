import React from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, onProductClick, onDragEnd, isEditMode }) => {
    return (
        <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="product-grid" direction="vertical">
                {(provided) => (
                    <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className="flex flex-wrap gap-4"
                    >
                        {products.map((product, index) => (
                            <Draggable key={product.id} draggableId={String(product.id)} index={index} isDragDisabled={!isEditMode}>
                                {(provided) => (
                                    <div
                                        ref={provided.innerRef}
                                        {...provided.draggableProps}
                                        {...provided.dragHandleProps}
                                        onClick={() => onProductClick(product)}
                                        className="w-40" // Set a fixed width for each item
                                    >
                                        <ProductCard product={product} isEditMode={isEditMode} />
                                    </div>
                                )}
                            </Draggable>
                        ))}
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>
        </DragDropContext>
    );
};

export default ProductGrid;