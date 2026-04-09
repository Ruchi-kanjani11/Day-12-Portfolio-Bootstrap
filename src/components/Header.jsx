import React from 'react'
import Logo from '../assets/img/logo.png'
import '../App.css';

const Header = () => {
    return (
        <>
            <nav className="navbar navbar-expand-lg">
                <div className="container-fluid">
                    <div>
                        <a className="navbar-brand" href="#"><img src={Logo} alt="" /></a>
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon" />
                        </button>
                    </div>
                    <div className="collapse navbar-collapse d-flex align-items-center justify-content-end" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0 m-3 mx-5">
                            <li className="nav-item">
                                <a className="nav-link active" aria-current="page" href="#">Home</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link active" aria-current="page" href="#">About</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link active" aria-current="page" href="#">Menu</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link active" aria-current="page" href="#">Blog</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link active" aria-current="page" href="#">Contact</a>
                            </li>
                        </ul>
                        <form className="d-flex">
                            <button className="btn btn-outline-warning text-secondary py-3 px-5 m-3 fw-semibold" type="submit">Order Online</button>
                        </form>
                    </div>
                </div>
            </nav>
            <section>
                <div className='header-background'>
                    <div style={{padding:"120px", paddingTop:"150px"}}>
                        <p style={{ color: "#fa961c" }} className='fw-semibold fs-4'>Discover your taste</p>
                        <h1 className='fw-bolder display-1'>We believe good food <br />offer great smile</h1>
                        <br />
                        <p className='lh-lg fw-medium'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Atque eligendi doloremque modi nisi, <br /> eveniet dolores hic voluptates fuga blanditiis pariatur.</p>
                        <button className='btn py-3 px-5 text-light fw-medium' style={{backgroundColor:"#fa961c"}}>Reservation</button>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Header
