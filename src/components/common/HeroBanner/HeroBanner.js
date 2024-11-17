
const HeroBanner = ({img}) => {
    return (
        <>
          <div className="hero-banner">
              <div className="container-fluid g-0 overflow-hidden">
                  <img src={img} alt=" Hero Banner" className="hero-banner-global" loading="lazy"/>
              </div>
          </div>
        </>
    );
};

export default HeroBanner;