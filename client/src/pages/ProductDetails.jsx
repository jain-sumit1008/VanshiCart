// ProductDetails.jsx (Corrected)
import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { Link, useParams } from "react-router-dom";
import ProductCategory from "./ProductCategory";
import { assets } from "../assets/assets";

const ProductDetails = () => {
    // 1. Destructure all necessary values from context
    const { product: allProducts, navigate, currency, addToCart } = useAppContext(); 
    // ^ Renamed 'product' from context to 'allProducts' to avoid conflict.
    
    const { id } = useParams();
    const [thumbnail, setThumbnail] = useState(null);
    const [relatedProduct, setRelatedProduct] = useState([]);

    // 2. Find the specific product being viewed
    const product = allProducts.find((item) => item._id === id); 

    // 3. Initial load useEffect to set the thumbnail and related products
    useEffect(() => {
        if (product) { // Check if 'product' is defined before accessing its properties
            setThumbnail(product.images[0] || null);

            // Logic to find related products
            let productsCopy = allProducts.slice();
            // Filter products that belong to the same category, excluding the current one
            productsCopy = productsCopy.filter((item) => item.category === product.category && item._id !== product._id);
            setRelatedProduct(productsCopy.slice(0, 5));
        }
    }, [allProducts, product]); // Dependency array updated

    // 4. Early return if the product is not found or not yet loaded
    if (!product) {
        return <div className="mt-12 flex justify-center items-center h-60"><p className="text-xl">Product not found...</p></div>;
    }

    // Use 'product' in the JSX now that it is guaranteed to be defined
    return (
        <div className="mt-12">
            <p>
                <Link to={"/"}>Home</Link> /
                <Link to={"/products"}> Products</Link> /
                <Link to={`/products/${product.category.toLowerCase()}/${product._id}`}> {product.category}</Link> /
                <span className="text-indigo-500"> {product.name}</span>
            </p>
            <div className="flex flex-col md:flex-row gap-16 mt-4">
                <div className="flex gap-3">
                    <div className="flex flex-col gap-3">
                        {product.images.map((image, index) => (
                            <div key={index} onClick={() => setThumbnail(image)} className="border max-w-24 border-gray-500/30 rounded overflow-hidden cursor-pointer" >
                                <img src={image} alt={`Thumbnail ${index + 1}`} />
                            </div>
                        ))}
                    </div>

                    <div className="border border-gray-500/30 max-w-100 rounded overflow-hidden">
                        <img src={thumbnail} alt="Selected product" className="w-full h-full object-cover" />
                    </div>
                </div>

                <div className="text-sm w-full md:w-1/2">
                    <h1 className="text-3xl font-medium">{product.name}</h1>

                    <div className="flex items-center gap-0.5 mt-1">
                        {Array(5).fill('').map((_, i) => (
                            <img key={i} src={i < 4 ? assets.star_icon : assets.star_dull_icon} alt="" className="w-4 w-3.5" />
                        ))}
                        <p className="text-base ml-2">(4)</p>
                    </div>

                    <div className="mt-6">
                        <p className="text-gray-500/70 line-through">MRP: {currency}{product.price}</p>
                        <p className="text-2xl font-medium">MRP: {currency}{product.offerPrice}</p>
                        <span className="text-gray-500/70">(inclusive of all taxes)</span>
                    </div>

                    <p className="text-base font-medium mt-6">About Product</p>
                    <ul className="list-disc ml-4 text-gray-500/70">
                        {product.description.map((desc, index) => (
                            <li key={index}>{desc}</li>
                        ))}
                    </ul>

                    <div className="flex items-center mt-10 gap-4 text-base">
                        <button onClick={() => addToCart(product._id)} className="w-full py-3.5 cursor-pointer font-medium bg-gray-100 text-gray-800/80 hover:bg-gray-200 transition" >
                            Add to Cart
                        </button>
                        <button onClick={() => { addToCart(product._id); navigate("/cart") }} className="w-full py-3.5 cursor-pointer font-medium bg-indigo-500 text-white hover:bg-indigo-800 transition" >
                            Buy now
                        </button>
                    </div>
                </div>
            </div>
            {/* You would typically render Related Products here */}
        </div>
    );
};

export default ProductDetails;