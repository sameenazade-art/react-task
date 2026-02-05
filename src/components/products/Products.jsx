import ProductsItem from "./ProductsItem";

function Products() {
    return (
        <div className="products">
            <h2>Discover Products</h2>
            <div className="products-collection">Browse our curated collection</div>
            <ProductsItem />
        </div>
    );
}

export default Products;