import Link from "next/link";

const CertificationHome = () => {
    return (
        <>
            <section className="certification-home-section ">
                <div className="container-fluid g-0">
                    <div className="row align-items-center">
                        <div className="col-xl-6 certification-left-pane p-l-160 ">
                            <h2 className="certification-title ">
                                Carbon Neutral
                                Certified
                            </h2>
                            <div className="certification-desc d-flex align-items-center justify-space-between">
                                <img src="/img/thumb/thumb-16.png" alt="vector" loading="lazy"/>
                                <p className="certification-desc-text">
                                    in 2020 responsible companies are seeking more ways
                                    to support our environment. ILD is the only lubricant
                                    supplier to be fully Carbon neutral.
                                </p>

                            </div>

                            <button className="certification-button m-t-30">Contact Us</button>
                        </div>
                        <div className="col-xl-6 certification-right-pane">
                            <img src="/img/thumb/thumb-15.webp" alt="thumb" loading="lazy"/>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default CertificationHome;