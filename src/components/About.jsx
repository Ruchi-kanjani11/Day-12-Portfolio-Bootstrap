import React from 'react'

const About = () => {
    return (
        <>
            <div className='container'>
                <div className='row justify-content-center'>
                    <div className='col-6'>
                        <img src="https://preview.colorlib.com/theme/allfood/assets/img/gallery/about2.png" alt="" srcset="" style={{ width: "570px", height: "700px", marginTop: "100px" }} />
                    </div>
                    <div className='col-6' style={{marginTop:"160px"}}>
                        <p className='fs-5 float-start' style={{ color: "#e9850a" }}>About Our Restaurant</p>
                        <h2 className='display-5 fw-medium float-start text-start mb-5'>We provide good food <br /> for your family</h2>
                        <p className='fw-semibold float-start fs-5 mb-4'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. <br /> Sapiente exercitationem dolorum dolorem, quaerat officia <br /> incidunt. Beatae vero magni!</p>
                        <p className='fw-lighter float-start fs-5 mb-4'>There are many variations of passages of Lorem Ipsum available, <br /> but the majority have suffered alteration in some form, by  <br />injected our, or randomised words which don't look even slightly <br /> believab If you are going to use a passage.</p>
                        <button className="btn btn-outline-warning text-secondary py-3 px-5 mt-3 fw-semibold text-start" type="submit">Learn More</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default About
