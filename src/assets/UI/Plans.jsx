import React from 'react'

const Plans = () => {
  return (
    <>
    <div id="plansection">
      <div className="total-plan">
        <div className="project-top">
          <h1 style={{color:"white", marginTop:"90px"}}>Our pricing plans</h1>
          <p style={{color:"rgba(255, 255, 255, 0.47)"}}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugit, error amet numquam iure provident voluptate esse quasi, veritatis totam voluptas nostrum quisquam eum porro a pariatur accusamus veniam.</p>
        </div>
        <div className="plan-bottom">
          <div className="first-PR">
          <div className="individual">
            <h1>Individual</h1>
            <div className="price">
              <p>$</p>
              <h1>9</h1>
              <h2>/m</h2>
            </div>
            <p className='prp' style={{marginTop:"50px"}}>1 person</p>
            <p className='prp'>10 projects</p>
            <p className='prp'>100 features</p>
            <p className='prp'>20GB storage</p>
            <button className='btn-p'>BUY NOW</button>
          </div>
          </div>
          <div className="second-PR">
          <div className="Startup">s
            <h1>Startup</h1>
            <div className="price">
              <p>$</p>
              <h1>29</h1>
              <h2>/m</h2>
            </div>
            <p className='prp' style={{marginTop:"50px"}}>10 person</p>
            <p className='prp'>100 projects</p>
            <p className='prp'>200 features</p>
            <p className='prp'>100GB storage</p>
            <button className='btn-p'>BUY NOW</button>
          </div>
          </div>
          <div className="third-PR">
          <div className="Enterprise">
            <h1>Enterprise</h1>
            <div className="price">
              <p>$</p>
              <h1>99</h1>
              <h2>/m</h2>
            </div>
            <p className='prp'  style={{marginTop:"50px"}}>10+ person</p>
            <p className='prp'>Unlimited projects</p>
            <p className='prp'>Unlimited features</p>
            <p className='prp'>1TB storage</p>
            <button className='btn-p'>BUY NOW</button>
          </div>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default Plans