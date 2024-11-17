import Link from "next/link";
const HeroHome = () => {
    return (
        <>
            <section className="hero-section overflow-hidden">
                <div className="container-fluid g-0">
                    <div className="row">
                        <div className="col-xl-12">
                            <div id="carouselExampleCaptions" className="carousel slide hero-slider" data-bs-ride="carousel" data-bs-interval="3000">
                                <div className="carousel-indicators">
                                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0"
                                            className="active" aria-current="true" aria-label="Slide 1"></button>
                                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1"
                                            aria-label="Slide 2"></button>
                                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2"
                                            aria-label="Slide 3"></button>
                                </div>
                                <div className="carousel-inner ">
                                    <div className="carousel-item active">
                                        <img src="/img/thumb/thumb-1.webp" className="d-block w-100" alt="..." loading="lazy"/>
                                        <div className="carousel-caption sld-1-caption">
                                            <h2 className="hero-title text-right m-b-0">Benz & Sinopec</h2>
                                            <p className="hero-body text-right m-b-50">Hand shaking of two Giants bring
                                                incessant
                                                innovation to <span> technology</span></p>
                                            <a href="/store" className="hero-btn"> Visit Store <img
                                                src="/img/vector/vector-13.svg" alt="vector"/></a>
                                        </div>
                                    </div>
                                    <div className="carousel-item ">
                                        <img src="/img/thumb/thumb-43.webp" className="d-block w-100" alt="..." loading="lazy"/>
                                        <div className="carousel-caption">
                                            <h2 className="hero-title text-right m-b-0">Best Solution For a<br /> Powerful Engine</h2>
                                            <p className="hero-body text-right m-b-50">Try our uniquely formulated Mercedes-Benz genuine engine oil.</p>
                                            
                                            <a href="/store" className="hero-btn"> Shop Now <img
                                                src="/img/vector/vector-13.svg" alt="vector"/></a>
                                        </div>
                                    </div>
                                    <div className="carousel-item ">
                                        <img src="/img/thumb/thumb-44.webp" className="d-block w-100" alt="..." loading="lazy"/>
                                        <div className="carousel-caption">
                                            <h2 className="hero-title text-right m-b-0">Stronger Power &<br /> Smooth Feeling</h2>
                                            <p className="hero-body text-right m-b-50">Try our uniquely formulated 100% synthetic engine oil specially made for trucks and buses.</p>
                                            <a href="/store" className="hero-btn"> Shop Now <img
                                                src="/img/vector/vector-13.svg" alt="vector"/></a>
                                        </div>
                                    </div>

                                </div>
                                <button className="carousel-control-prev" type="button"
                                        data-bs-target="#carouselExampleCaptions"
                                        data-bs-slide="prev">
                                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                                    <span className="visually-hidden">Previous</span>
                                </button>
                                <button className="carousel-control-next" type="button"
                                        data-bs-target="#carouselExampleCaptions"
                                        data-bs-slide="next">
                                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                                    <span className="visually-hidden">Next</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

            </section>
        </>
    );
};

export default HeroHome;