import ProductsCart from "./ProductsCart";

function ProductsItem() {
    return (
        <div className="products-item">
              <ProductsCart />  
              <ProductsCart />
              <ProductsCart />
              <ProductsCart />
              <ProductsCart />
        </div>
    );
}

export default ProductsItem;