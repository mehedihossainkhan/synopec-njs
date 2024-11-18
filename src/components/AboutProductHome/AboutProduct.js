import Link from "next/link";

const AboutProduct = () => {
    const products = [
        {
            id: 1,
            name: "ENGINE OIL",
            details: "The only place you can buy premium products for your car",
            tag: "Click to try our oil selector",
            imgSrc: "/img/thumb/thumb-2.png",
        },
        {
            id: 2,
            name: "SALES",
            details: "Buy 2 Tulux T500 18L Diesel Engine Oil",
            tag: "and get 4L free",
            imgSrc: "/img/thumb/thumb-3.png",
        },
        {
            id: 3,
            name: "ENGINE OIL",
            details: "The only place you can buy premium products for your car",
            tag: "Delivered straight to you",
            code: "CODE: TLX2FOR4L",
            imgSrc: "/img/thumb/thumb-4.png",
        },
    ];
    return (
        <section className="product-detail-section-1">
            <div className="container-fluid g-0">
                <div className="row">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="col-xl-4 p-t-25 p-l-35 product-col p-b-25"
                            style={{ backgroundImage: `url(${product.imgSrc})` }}
                        >
                            <div className="product-info m-b-130">
                                <h3 className="product-name">{product.name}</h3>
                                <p className="product-details w-50">{product.details}</p>
                                <span className="product-tag">{product.tag}</span>
                                {product.code && <p className="product-code">{product.code}</p>}
                            </div>
                            <Link href="#" className="try-now-btn">
                                Shop Now <img src="/img/vector/vector-11.svg" alt="vector" loading="lazy"/>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutProduct;
