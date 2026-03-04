import Navbar from "../components/navbar"
import React, { useState, useMemo } from 'react';
import Barcode from 'react-barcode';


function Products() {
    const PRODUCT_DATA = [
        { id: 1001, img: 'https://images.unsplash.com/photo-1761839259946-2d80f8e72e18?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Elegant Minimalist Desk Lamp', price: 79.99, barcode: '123456789012' },
        { id: 1002, img: 'https://plus.unsplash.com/premium_photo-1762548729781-cf15430fc131?q=80&w=784&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Premium Espresso Blend Beans', price: 19.50, barcode: '234567890123' },
        { id: 1003, img: 'https://images.unsplash.com/photo-1763689389840-0afa417e0939?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Noise-Cancelling Over-Ear Headphones', price: 249.00, barcode: '345678901234' },
        { id: 1004, img: 'https://images.unsplash.com/photo-1763742150863-1e1ce92195bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Vintage Leather Travel Wallet', price: 45.99, barcode: '456789012345' },
        { id: 1005, img: 'https://plus.unsplash.com/premium_photo-1763306456597-472857742ecb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Artisan Scented Candle Set (3-Pack)', price: 34.95, barcode: '567890123456' },
        { id: 1006, img: 'https://plus.unsplash.com/premium_photo-1674347954853-79c8ce290ce8?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'High-Performance Gaming Mouse', price: 65.00, barcode: '678901234567' },
        { id: 1007, img: 'https://images.unsplash.com/photo-1763742150863-1e1ce92195bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Organic Cotton Bed Sheet Set', price: 129.99, barcode: '789012345678' },
        { id: 1008, img: 'https://images.unsplash.com/photo-1761839259946-2d80f8e72e18?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Portable Bluetooth Speaker', price: 89.00, barcode: '890123456789' },
        { id: 1001, img: 'https://images.unsplash.com/photo-1761839259946-2d80f8e72e18?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Elegant Minimalist Desk Lamp', price: 79.99, barcode: '123456789012' },
        { id: 1002, img: 'https://plus.unsplash.com/premium_photo-1762548729781-cf15430fc131?q=80&w=784&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Premium Espresso Blend Beans', price: 19.50, barcode: '234567890123' },
        { id: 1003, img: 'https://images.unsplash.com/photo-1763689389840-0afa417e0939?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Noise-Cancelling Over-Ear Headphones', price: 249.00, barcode: '345678901234' },
        { id: 1004, img: 'https://images.unsplash.com/photo-1763742150863-1e1ce92195bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Vintage Leather Travel Wallet', price: 45.99, barcode: '456789012345' },
        { id: 1005, img: 'https://plus.unsplash.com/premium_photo-1763306456597-472857742ecb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Artisan Scented Candle Set (3-Pack)', price: 34.95, barcode: '567890123456' },
        { id: 1006, img: 'https://plus.unsplash.com/premium_photo-1674347954853-79c8ce290ce8?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'High-Performance Gaming Mouse', price: 65.00, barcode: '678901234567' },
        { id: 1007, img: 'https://images.unsplash.com/photo-1763742150863-1e1ce92195bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Organic Cotton Bed Sheet Set', price: 129.99, barcode: '789012345678' },
        { id: 1008, img: 'https://images.unsplash.com/photo-1761839259946-2d80f8e72e18?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Portable Bluetooth Speaker', price: 89.00, barcode: '890123456789' },
        { id: 1006, img: 'https://plus.unsplash.com/premium_photo-1674347954853-79c8ce290ce8?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'High-Performance Gaming Mouse', price: 65.00, barcode: '678901234567' },
        { id: 1007, img: 'https://images.unsplash.com/photo-1763742150863-1e1ce92195bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Organic Cotton Bed Sheet Set', price: 129.99, barcode: '789012345678' },
        { id: 1008, img: 'https://images.unsplash.com/photo-1761839259946-2d80f8e72e18?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Portable Bluetooth Speaker', price: 89.00, barcode: '890123456789' },
        { id: 1001, img: 'https://images.unsplash.com/photo-1761839259946-2d80f8e72e18?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Elegant Minimalist Desk Lamp', price: 79.99, barcode: '123456789012' },
        { id: 1002, img: 'https://plus.unsplash.com/premium_photo-1762548729781-cf15430fc131?q=80&w=784&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Premium Espresso Blend Beans', price: 19.50, barcode: '234567890123' },
        { id: 1003, img: 'https://images.unsplash.com/photo-1763689389840-0afa417e0939?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Noise-Cancelling Over-Ear Headphones', price: 249.00, barcode: '345678901234' },
        { id: 1004, img: 'https://images.unsplash.com/photo-1763742150863-1e1ce92195bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Vintage Leather Travel Wallet', price: 45.99, barcode: '456789012345' },
        { id: 1005, img: 'https://plus.unsplash.com/premium_photo-1763306456597-472857742ecb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Artisan Scented Candle Set (3-Pack)', price: 34.95, barcode: '567890123456' },
        { id: 1006, img: 'https://plus.unsplash.com/premium_photo-1674347954853-79c8ce290ce8?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'High-Performance Gaming Mouse', price: 65.00, barcode: '678901234567' },
        { id: 1007, img: 'https://images.unsplash.com/photo-1763742150863-1e1ce92195bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Organic Cotton Bed Sheet Set', price: 129.99, barcode: '789012345678' },
        { id: 1008, img: 'https://images.unsplash.com/photo-1761839259946-2d80f8e72e18?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Portable Bluetooth Speaker', price: 89.00, barcode: '890123456789' },
        { id: 1006, img: 'https://plus.unsplash.com/premium_photo-1674347954853-79c8ce290ce8?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'High-Performance Gaming Mouse', price: 65.00, barcode: '678901234567' },
        { id: 1007, img: 'https://images.unsplash.com/photo-1763742150863-1e1ce92195bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Organic Cotton Bed Sheet Set', price: 129.99, barcode: '789012345678' },
        { id: 1008, img: 'https://images.unsplash.com/photo-1761839259946-2d80f8e72e18?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Portable Bluetooth Speaker', price: 89.00, barcode: '890123456789' },
        { id: 1001, img: 'https://images.unsplash.com/photo-1761839259946-2d80f8e72e18?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Elegant Minimalist Desk Lamp', price: 79.99, barcode: '123456789012' },
        { id: 1002, img: 'https://plus.unsplash.com/premium_photo-1762548729781-cf15430fc131?q=80&w=784&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Premium Espresso Blend Beans', price: 19.50, barcode: '234567890123' },
        { id: 1003, img: 'https://images.unsplash.com/photo-1763689389840-0afa417e0939?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Noise-Cancelling Over-Ear Headphones', price: 249.00, barcode: '345678901234' },
        { id: 1004, img: 'https://images.unsplash.com/photo-1763742150863-1e1ce92195bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Vintage Leather Travel Wallet', price: 45.99, barcode: '456789012345' },
        { id: 1005, img: 'https://plus.unsplash.com/premium_photo-1763306456597-472857742ecb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Artisan Scented Candle Set (3-Pack)', price: 34.95, barcode: '567890123456' },
        { id: 1006, img: 'https://plus.unsplash.com/premium_photo-1674347954853-79c8ce290ce8?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'High-Performance Gaming Mouse', price: 65.00, barcode: '678901234567' },
        { id: 1007, img: 'https://images.unsplash.com/photo-1763742150863-1e1ce92195bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Organic Cotton Bed Sheet Set', price: 129.99, barcode: '789012345678' },
        { id: 1008, img: 'https://images.unsplash.com/photo-1761839259946-2d80f8e72e18?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Portable Bluetooth Speaker', price: 89.00, barcode: '890123456789' },
        { id: 1006, img: 'https://plus.unsplash.com/premium_photo-1674347954853-79c8ce290ce8?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'High-Performance Gaming Mouse', price: 65.00, barcode: '678901234567' },
        { id: 1007, img: 'https://images.unsplash.com/photo-1763742150863-1e1ce92195bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Organic Cotton Bed Sheet Set', price: 129.99, barcode: '789012345678' },
        { id: 1008, img: 'https://images.unsplash.com/photo-1761839259946-2d80f8e72e18?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Portable Bluetooth Speaker', price: 89.00, barcode: '890123456789' },
        { id: 1001, img: 'https://images.unsplash.com/photo-1761839259946-2d80f8e72e18?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Elegant Minimalist Desk Lamp', price: 79.99, barcode: '123456789012' },
        { id: 1002, img: 'https://plus.unsplash.com/premium_photo-1762548729781-cf15430fc131?q=80&w=784&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Premium Espresso Blend Beans', price: 19.50, barcode: '234567890123' },
        { id: 1003, img: 'https://images.unsplash.com/photo-1763689389840-0afa417e0939?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Noise-Cancelling Over-Ear Headphones', price: 249.00, barcode: '345678901234' },
        { id: 1004, img: 'https://images.unsplash.com/photo-1763742150863-1e1ce92195bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Vintage Leather Travel Wallet', price: 45.99, barcode: '456789012345' },
        { id: 1005, img: 'https://plus.unsplash.com/premium_photo-1763306456597-472857742ecb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Artisan Scented Candle Set (3-Pack)', price: 34.95, barcode: '567890123456' },
        { id: 1006, img: 'https://plus.unsplash.com/premium_photo-1674347954853-79c8ce290ce8?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'High-Performance Gaming Mouse', price: 65.00, barcode: '678901234567' },
        { id: 1007, img: 'https://images.unsplash.com/photo-1763742150863-1e1ce92195bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Organic Cotton Bed Sheet Set', price: 129.99, barcode: '789012345678' },
        { id: 1008, img: 'https://images.unsplash.com/photo-1761839259946-2d80f8e72e18?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Portable Bluetooth Speaker', price: 89.00, barcode: '890123456789' },
        { id: 1001, img: 'https://images.unsplash.com/photo-1761839259946-2d80f8e72e18?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Elegant Minimalist Desk Lamp', price: 79.99, barcode: '123456789012' },
        { id: 1002, img: 'https://plus.unsplash.com/premium_photo-1762548729781-cf15430fc131?q=80&w=784&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Premium Espresso Blend Beans', price: 19.50, barcode: '234567890123' },
        { id: 1003, img: 'https://images.unsplash.com/photo-1763689389840-0afa417e0939?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Noise-Cancelling Over-Ear Headphones', price: 249.00, barcode: '345678901234' },
        { id: 1004, img: 'https://images.unsplash.com/photo-1763742150863-1e1ce92195bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Vintage Leather Travel Wallet', price: 45.99, barcode: '456789012345' },
        { id: 1005, img: 'https://plus.unsplash.com/premium_photo-1763306456597-472857742ecb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Artisan Scented Candle Set (3-Pack)', price: 34.95, barcode: '567890123456' },
        { id: 1006, img: 'https://plus.unsplash.com/premium_photo-1674347954853-79c8ce290ce8?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'High-Performance Gaming Mouse', price: 65.00, barcode: '678901234567' },
        { id: 1007, img: 'https://images.unsplash.com/photo-1763742150863-1e1ce92195bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Organic Cotton Bed Sheet Set', price: 129.99, barcode: '789012345678' },
        { id: 1008, img: 'https://images.unsplash.com/photo-1761839259946-2d80f8e72e18?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Portable Bluetooth Speaker', price: 89.00, barcode: '890123456789' },
    ];
    const products = useMemo(() => PRODUCT_DATA, []);
    return (
        <>
            <Navbar />
            <div className="min-h-screen pt-10 flex justify-center items-start bg-gray-50">
                <div className="p-8 w-[90%]">
                    <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden w-full">
                        <table className="min-w-full divide-y divide-gray-200">

                            {/* Table Header - Visibly Distinct */}
                            <thead className="bg-gray-800 text-white">
                                <tr>
                                    <th scope="col" className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider rounded-tl-xl">
                                        ID
                                    </th>
                                    <th scope="col" className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider">
                                        Image
                                    </th>
                                    <th scope="col" className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider">
                                        Name
                                    </th>
                                    <th scope="col" className="px-3 py-2 text-right text-xs font-semibold uppercase tracking-wider">
                                        Price
                                    </th>
                                    <th scope="col" className="px-3 py-2 text-right text-xs font-semibold uppercase tracking-wider rounded-tr-xl">
                                        Barcode
                                    </th>
                                </tr>
                            </thead>

                            {/* Table Body */}
                            <tbody className="bg-white divide-y divide-gray-200">
                                {products.map((product, index) => (
                                    <tr
                                        key={product.id}
                                        // Alternating row color
                                        className={index % 2 === 0 ? 'bg-white  hover:bg-gray-50 transition duration-150' : 'bg-gray-100 hover:bg-gray-150 transition duration-200'}
                                    >
                                        {/* ID */}
                                        <td className="px-3 py-1 whitespace-nowrap text-sm font-medium text-gray-900">
                                            {product.id}
                                        </td>

                                        {/* Image */}
                                        <td className="px-3 py-1 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="flex-shrink-0 h-5 w-5 relative group">
                                                    <img
                                                        className="h-5 w-5 rounded-md object-cover border border-gray-200"
                                                        src={product.img}
                                                        alt={product.name}
                                                        onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/40x40/f1f1f1/999?text=IMG"; }}
                                                    />
                                                    <div
                                                        className={`absolute z-50 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 group-hover:block transition-opacity duration-300 pointer-events-none w-32 h-32 ${index < 5 ? `mt-2 top-full ` : `mb-2 bottom-full `}`}
                                                    >
                                                        <div
                                                            className="relative bg-white shadow-xl rounded-lg p-1 border   border-gray-300 w-full h-full"
                                                        >
                                                            <img
                                                                className="w-full h-full object-contain rounded-md"
                                                                src={product.img}
                                                                alt={product.name}
                                                                onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/40x40/f1f1f1/999?text=IMG"; }}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>

                                        {/* Product Name */}
                                        <td className="px-3 py-1 text-sm font-medium text-gray-700">
                                            {product.name}
                                        </td>

                                        {/* Price */}
                                        <td className="px-3 py-1 whitespace-nowrap text-sm text-right text-gray-600 font-semibold">
                                            ${product.price.toFixed(2)}
                                        </td>

                                        {/* Barcode (Non-Text Visualization) */}
                                        <td className="px-3 py-1 flex justify-end align-center whitespace-nowrap text-sm text-gray-500">
                                            <Barcode value={product.barcode} displayValue={false} background="transparent" margin={0} width={0.6} height={15} />
                                            {/* <BarcodeDisplay code= /> */}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="mt-8 text-center text-sm text-gray-500">
                        The Barcode field is generated using CODE128 standard format
                    </div>
                </div>
            </div>
        </>
    )
}

export default Products