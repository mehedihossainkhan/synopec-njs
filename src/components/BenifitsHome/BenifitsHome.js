import Link from "next/link";


const BenifitsHome = () => {
    return (
        <>
            <div className="benifit-section p-b-100">
                <div className="container-lg">
                    <div className="row">
                        <div className="col-xl-12 text-center m-b-35">
                            <h2 className="common-title m-b-35">
                                <span>Features</span> & <span>Benefits</span>
                            </h2>
                            <p className="common-sub">
                                SINOPEC 4T/ SL MA2 20W-50 is formulated with premium base oils and a multifunctional
                                additive system. It meets the requirements of the Japanese Automobile Standards
                                Organization &#40;JASO&#41;
                            </p>
                        </div>
                        <div className="col-xl-12">
                            <img src="/img/thumb/thumb-7.png" alt="benifits" loading="lazy"/>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default BenifitsHome;