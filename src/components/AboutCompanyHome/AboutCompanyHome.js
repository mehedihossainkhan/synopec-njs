import Link from "next/link";

const AboutCompanyHome = () => {
    return (
        <>
            <section className="our-company-section p-t-135 p-b-135">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-12 text-center">
                            <h2 className="company-title">
                                Our Company
                            </h2>
                            <p className="company-body">
                                SINOPEC aims to provide the highest quality products and professional services and
                                supports to all
                                of our customers. We carry and distribute products that cater to Automotive,
                                Motorcycles,
                                Industrial, Power Plant, Mining, and Marine industries.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="c-overlay">
                    <img src="/img/bg/bg-1.png" alt="bg" loading="lazy"/>
                </div>
            </section>
        </>
    );
};

export default AboutCompanyHome;