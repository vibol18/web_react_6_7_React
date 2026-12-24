import React, { useState } from 'react'

function Products() {
    //array 
    const [products, setProducts] = useState([
            { id: 1, name: "Wireless Mouse", price: 25, category: "Electronics", stock: 40 },
            { id: 2, name: "Mechanical Keyboard", price: 85, category: "Electronics", stock: 22 },
            { id: 3, name: "USB-C Hub", price: 35, category: "Accessories", stock: 50 },
            { id: 4, name: "27-Inch Monitor", price: 240, category: "Electronics", stock: 12 },
            { id: 5, name: "Laptop Stand", price: 30, category: "Office", stock: 35 },
            { id: 6, name: "Noise-Canceling Headphones", price: 150, category: "Audio", stock: 18 },
            { id: 7, name: "Webcam 1080p", price: 60, category: "Electronics", stock: 27 },
            { id: 8, name: "Desk Mat", price: 20, category: "Office", stock: 60 },
            { id: 9, name: "Portable SSD 1TB", price: 95, category: "Storage", stock: 15 },
            { id: 10, name: "Bluetooth Speaker", price: 45, category: "Audio", stock: 30 }
        ]);
  return (
    <div>
        {/* //text-truncate */}
    </div>
  )
}

export default Products