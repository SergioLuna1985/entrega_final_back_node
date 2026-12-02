export function checkProducts(products) {

    if (products.length > 1) {
        let result = [...products];

        const methods = {

            checkStock() {

                result = result.map(product => {
                    if (product.stock < 3) {
                        product = { ...product, stock_status: "Low stock" };
                    }

                    if (product.stock > 2) {
                        product = { ...product, stock_status: "In stock" };
                    }
                    return product;
                })

                return methods;
            },

            checkDiscount() {
                result = result.map(product => {

                    if (product.has_discount === true && product.price > 0) {
                        product = { ...product, price_with_discount: product.price - (product.price * (product.discount / 100)) };
                    }
                    return product;
                });
                return methods;
            },

            getResults() {
                return result;
            }
        };

        return methods;

    } else {

        let result = { ...products }

        const methods = {

            checkStock() {

                if (result.stock < 3) {
                    result = { ...result, stock_status: "Low stock" };
                }

                if (result.stock > 2) {
                    result = { ...result, stock_status: "In stock" };
                }

                return methods;
            },

            checkDiscount() {
                if (result.has_discount === true && result.price > 0) {
                    result = { ...result, price_with_discount: result.price - (result.price * (result.discount / 100)) };
                }
                return methods;
            },

            getResults() {
                return result;
            }
        };

        return methods;
    }
}