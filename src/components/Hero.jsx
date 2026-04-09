import React from 'react'
import '../App.css'

const Hero = () => {
    return (
        <>
            <div className='hero-background'>
                <p className='text-center fs-5' style={{ color: "#e9850a" }}>Our offered menu</p>
                <h2 className='text-center display-5 fw-medium'>Same trendy and popular <br />courses offered</h2>
                <div className='d-flex justify-content-center'>
                    <ul className='list-unstyled mt-3 d-flex'>
                        <li className='p-5'><button className='btn text-light' style={{ background: "#e9850a" }}>Special</button></li>
                        <li className='p-5 mt-2'>Lunch</li>
                        <li className='p-5 mt-2'>Breakfast</li>
                        <li className='p-5 mt-2'>Dinner</li>
                    </ul>
                </div>
            </div>
            <div style={{ overflow: "hidden", lineHeight: 0 }}>
                <img src="https://preview.colorlib.com/theme/allfood/assets/img/gallery/gallery1.png"
                    alt="" style={{ width: "600px", height: "700px", display: "block", float: "left" }} />

                <img src="https://preview.colorlib.com/theme/allfood/assets/img/gallery/gallery2.png"
                    alt="" style={{ width: "500px", height: "700px", display: "block", float: "left" }} />

                <img src="https://preview.colorlib.com/theme/allfood/assets/img/gallery/gallery3.png"
                    alt="" style={{ width: "420px", height: "350px", display: "block", float: "left" }} />

                <img src="https://preview.colorlib.com/theme/allfood/assets/img/gallery/gallery4.png"
                    alt="" style={{ width: "420px", height: "350px", display: "block", float: "left" }} />
            </div>  
        </>
    )
}

export default Hero
