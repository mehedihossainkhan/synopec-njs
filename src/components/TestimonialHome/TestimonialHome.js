
function Slider({data, active}) {
    return(
        <div className={`swiper-slide ${active ? 'swiper-slide-active' : '' }`}>
            <div className="client-item">
                <div className="client-image">
                    <img src={data.image} alt="client" loading="lazy"/>
                </div>
                <div className="client-content">
                    <h3>{data.name}</h3>
                    <p>{data.position}</p>
                </div>
            </div>
        </div>
    )
}

function TestimonialHome() {

    // every 2 second update the active slide
    

  return (
    <>
        <section className="testimonial-section">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-xl-10 d-flex flex-column justify-content-center align-items-center">
                        <div className="header col-xl-8  d-flex justify-content-center">
                            <h1 className="text-center">Our customers are at the
                                heart of everything we do!</h1>
                        </div>
                        <div className="testimonial-rating">
                            <div className="rating-item">
                                <p>Excellent</p>
                                <img src="./img/thumb/thumb-33.png" alt="5 star" loading="lazy"/>
                            </div>
                            <div className="rating-item">
                                <p>230+ reviews on</p>
                                <img src="./img/thumb/thumb-34.png" alt="trustpilot" loading="lazy"/>
                            </div>
                        </div>
                        <div className="testimonial-paragraph col-xl-11">
                            <p>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Risus ridiculus placerat nibh diam urna quam. Euismod lorem tincidunt feugiat et leo auctor sem sit. Parturient tellus mauris, turpis adipiscing sit faucibus pharetra, risus. Ultricies neque diam metus amet feugiat a erat sed blandit. Potenti sit ipsum viverra mauris nunc. Vitae aliquet tincidunt in sed condimentum sed. Sed erat nisl, egestas mi neque non pellentesque. Lectus sed rhoncus erat et facilisi. In neque, convallis in odio. Integer et id nunc ut ultricies vitae dolor sodales.
                            </p>
                        </div>

                        <div className="testimonial-clients col-xl-11">
                            <div className="swiper">
                                <div className="swiper-wrapper">
                                    <Slider data={{image: "./img/thumb/thumb-22.webp", name: "John Doe", position: "CEO, Company Name"}} active={false}/>
                                    <Slider data={{image: "./img/thumb/thumb-23.webp", name: "John Doe", position: "CEO, Company Name"}} active={false}/>
                                    <Slider data={{image: "./img/thumb/thumb-24.webp", name: "John Doe", position: "CEO, Company Name"}} active={true}/>
                                    <Slider data={{image: "./img/thumb/thumb-25.webp", name: "John Doe", position: "CEO, Company Name"}} active={false}/>
                                    <Slider data={{image: "./img/thumb/thumb-26.webp", name: "John Doe", position: "CEO, Company Name"}} active={false}/>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  );
}

export default TestimonialHome;