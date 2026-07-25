import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";


function TestProducts() {

    const [products, setProducts] = useState([]);


    useEffect(() => {

        getProducts()
            .then((data) => {

                console.log(data);

                setProducts(data);

            });


    }, []);



    return (
        <div>

            <h1>Products</h1>


            {
                products.map(product => (

                    <div key={product.id}>

                        <h2>{product.name}</h2>

                        <p>{product.price}</p>

                        <img
                            src={product.image}
                            width="200"
                        />

                    </div>

                ))
            }


        </div>
    )

}


export default TestProducts;