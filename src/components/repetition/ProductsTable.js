import React from "react";
import Products from "../../data/products"
import "./ProductsTable.css"

const productRowData = Products.map((product, i) => {
    const productId = product.id
    const productName = product.name
    const productPrice = product.price

    return (
        <tr key={productId} className={i % 2 === 0 ? 'Par' : 'Impar'}>
            <td>{productId}</td>
            <td>{productName}</td>
            <td>R$ {productPrice}</td>
        </tr>
    )
})

export default props => {

    return (
        <div className="ProductTable">
            <table>
                <thead className="TableHeader">
                    <tr>
                        <th>Product ID</th>
                        <th>Product Name</th>
                        <th>Product Price</th>
                    </tr>
                </thead>
                <tbody>
                    {productRowData}
                </tbody>
            </table>
        </div>
    )
}