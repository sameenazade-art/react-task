import ProductsPrice from "./ProductsPrice";

function ProductsCollection() {
    return(
        <>
            <div className="headphones">🎧</div>
            <span className="electronics">Electronics</span>
            <h3>Wireless Headphones</h3>
            <p>Premium sound quality with active noise cancellation.</p>

            <ProductsPrice />

        </>       
    )
}

export default ProductsCollection;