import Link from "next/link";

const CompanyFeatureHome = () => {
    return (
        <>
            <section className="our-feature-section p-t-80 p-b-65">
                <div className="container">
                    <div className="row ">
                        <div className="col-xl-3 text-center">
                            <div className="feature-logo m-b-15">
                                <img src="/img/vector/vector-1.svg" alt="vector" loading="lazy"/>
                            </div>
                            <p className="feature-body">
                                Serving the Bangladesh market since 2018
                            </p>
                        </div>
                        <div className="col-xl-3 text-center">
                            <div className="feature-logo m-b-15">
                                <img src="/img/vector/vector-2.svg" alt="vector" loading="lazy"/>
                            </div>
                            <p className="feature-body">
                                Served over 1M+ customers nationwide
                            </p>
                        </div>
                        <div className="col-xl-3 text-center">
                            <div className="feature-logo m-b-15">
                                <img src="/img/vector/vector-3.svg" alt="vector" loading="lazy"/>
                            </div>
                            <p className="feature-body">
                                Price & Quality competitive due to Sinopec’s global strength
                            </p>
                        </div>
                        <div className="col-xl-3 text-center">
                            <div className="feature-logo m-b-15">
                                <img src="/img/vector/vector-4.svg" alt="vector" loading="lazy"/>
                            </div>
                            <p className="feature-body">
                                Most value for money product in the market
                            </p>
                        </div>
                    </div>
                </div>
            </section>

        </>
    );
};

export default CompanyFeatureHome;