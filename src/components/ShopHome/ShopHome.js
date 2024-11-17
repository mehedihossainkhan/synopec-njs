function ShopHomeItems({img, name, price}) {
    return (
        <div className="shop-home-items d-flex flex-column col-xl-3">
            <div className="shop-home-item-img d-flex justify-content-center align-items-center">
                <div className="img-wrapper">
                    <img src={img} alt="product" loading="lazy"/>
                </div>
            </div>
            <p className="shop-home-item-name m-b-0">
                {name}
            </p>
            <h6 className="shop-home-item-price m-b-0">{price}</h6>

            <button className="shop-home-item-btn">
                <img src="img/vector/vector-17.svg" alt="" loading="lazy"/>
                <p>Add to Cart</p>
            </button>
        </div>
    );
}

function ShopHome() {
    return (
      <>
          <section className="p-t-65 p-b-65 shop-home-section">
              <div className="container">
                  <div className="row">
                      <div className="col-xl-12">
                          <h2 className="shop-home-title">
                            Shop our <span>Premium</span> line of <span>Lubricants</span> today
                          </h2>
                          <div className="shop-home-items-container row">
                            <ShopHomeItems img="/img/thumb/thumb-18.webp" name="SINOPEC 18L ANTI-WEAR HYDRAULIC OIL L-HM68" price="7,700BDT" />
                            <ShopHomeItems img="/img/thumb/thumb-19.webp" name="SINOPEC 18L TULUX T500 DIESEL ENGINE OIL SAE 20W-50" price="10,700BDT" />
                            <ShopHomeItems img="/img/thumb/thumb-20.webp" name="SINOPEC 18L TULUX T500 DIESEL ENGINE OIL SAE 15W-40" price="3,700BDT" />
                            <ShopHomeItems img="/img/thumb/thumb-21.webp" name="SINOPEC 4L JUSTAR J500 ENGINE OIL SL/CF 15W-40" price="3,900BDT" />
                          </div>
                      </div>
                      <div className="shop-home-more-items">
                        <a href="#">Shop more products</a>
                      </div>
  
                  </div>
              </div>
          </section>
      </>
    );
  }
  
  export default ShopHome;