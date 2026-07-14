import React from 'react';
import smilingBoyfriendImage from "../images/avatar/studio-portrait-emotional-happy-funny-smiling-boyfriend.jpg";
import blondeWomanImage from "../images/avatar/pretty-blonde-woman.jpg";
import beardedMaleImage from "../images/avatar/portrait-young-redhead-bearded-male.jpg";
import womenStandingImage from "../images/avatar/portrait-beautiful-young-woman-standing-grey-wall.jpg";

function SecondSection() {
  return (
    <div>
      <section className="featured-section">
                <div className="container">
                    <div className="row">

                        <div className="col-lg-8 col-12">
                            <div className="avatar-group d-flex flex-wrap align-items-center">
                                <img src={womenStandingImage} className="img-fluid avatar-image" alt="" />

                                <img src={beardedMaleImage} className="img-fluid avatar-image avatar-image-left" alt="" />

                                <img src={blondeWomanImage} className="img-fluid avatar-image avatar-image-left" alt="" />

                                <img src={smilingBoyfriendImage} className="img-fluid avatar-image avatar-image-left" alt="" />

                                <div className="reviews-group mt-3 mt-lg-0">
                                    <strong>4.5</strong>

                                    <i className="bi-star-fill"></i>
                                    <i className="bi-star-fill"></i>
                                    <i className="bi-star-fill"></i>
                                    <i className="bi-star-fill"></i>
                                    <i className="bi-star"></i>

                                    <small className="ms-3">2,564 reviews</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
    </div>
  )
}

export default SecondSection;
