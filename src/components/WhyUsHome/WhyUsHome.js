import Link from "next/link";

const WhyUsHome = () => {
    return (
      <>
          <div className="why-us-section p-t-65 p-b-65">
              <div className="container">
                  <div className="row m-b-50">
                      <div className="col-xl-12 text-center">
                          <h2 className="common-title">
                              Why buy from <span>Us</span> ?
                          </h2>
                      </div>
                  </div>
                  <div className="row justify-content-between">
                      <div className="col-xl-5 d-flex align-items-center m-b-25">
                          <img src="/img/vector/vector-6.svg" alt="" className="why-us-icon m-r-15" loading="lazy"/>
                          <p className="why-us-body">
                              Delivered straight to your doorstep
                          </p>
                      </div>
                      <div className="col-xl-3 d-flex align-items-center m-b-25 justify-content-center">
                          <img src="/img/vector/vector-8.svg" alt="" className="why-us-icon m-r-15" loading="lazy"/>
                          <p className="why-us-body">
                              Payment by bKash
                          </p>
                      </div>
                      <div className="col-xl-4 d-flex align-items-center m-b-25 justify-content-end">
                          <img src="/img/vector/vector-10.svg" alt="" className="why-us-icon m-r-15" loading="lazy"/>
                          <p className="why-us-body">
                              Quality Guaranteed
                          </p>
                      </div>
                      <div className="col-xl-5 d-flex align-items-center">
                          <img src="/img/vector/vector-5.svg" alt="" className="why-us-icon m-r-15" loading="lazy"/>
                          <p className="why-us-body">
                              Authorized Distributors
                          </p>
                      </div>
                      <div className="col-xl-3 d-flex align-items-center justify-content-center">
                          <img src="/img/vector/vector-7.svg" alt="" className="why-us-icon m-r-15" loading="lazy"/>
                          <p className="why-us-body">
                              Made in Singapore
                          </p>
                      </div>
                      <div className="col-xl-4 d-flex align-items-center justify-content-end">
                          <img src="/img/vector/vector-9.svg" alt="" className="why-us-icon m-r-15" loading="lazy"/>
                          <p className="why-us-body">
                              Competitive Pricing
                          </p>
                      </div>
                  </div>
              </div>
          </div>
      </>
    );
};

export default WhyUsHome;