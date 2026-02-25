import './Fist.css'
import img from '../assets/lo.svg'
import img1 from '../assets/4r1.jpg'
import img2 from '../assets/2r2.jpeg'
import img3 from '../assets/4r4.jpg'
import img4 from '../assets/3r3.png'
import img5 from '../assets/img3.jpg'
import img6 from '../assets/i1.svg'
import img7 from '../assets/i2.svg'
import img8 from '../assets/i3.svg'
import img9 from '../assets/i4.svg'
function Fist() {

  return (
    <>
      <div className="dashboard">
        <div className="content">
          {/* <div className='admin'></div> */}
          <h1 className="heading">Dashboard Overview</h1>

          <div className="cards">
            <div className="card blue">
             
              <div>
                <p>Total Users</p>
                <h2>8,934</h2>
              </div>
              <div>
                <img src={img6} alt="" className='i' />
              </div>

            </div>

            <div className="card purple">
              <div>
                <p>Total Celebrities</p>
                <h2>250</h2>
              </div>
               <div>
                <img src={img7} alt="" className='i' />
              </div>

            </div>

            <div className="card green">
              <div>
                <p>Total Bookings</p>
                <h2>15,234</h2>
              </div>
               <div>
                <img src={img8} alt="" className='i' />
              </div>

            </div>

            <div className="card orange">
              <div>
                <p>Total Revenue</p>
                <h2>₹45.7M</h2>
              </div>
                <div>
                <img src={img9} alt="" className='i' />
              </div>
            </div>
          </div>


          <div className="bottom">
            <div className="box">
              <h3>Recent Bookings</h3>

              <div className="row">
                <div>
                  <strong>Rajesh Kumar</strong>
                  <p>Rahul Sharma</p>
                </div>
                <div className="right">
                  <div className='r1'>
                    <span className="amount">₹5,000</span>
                  </div>
                  <div className='rb'><p className="status pending">Pending</p></div>
                </div>
              </div>

              <div className="row">
                <div>
                  <strong>Meera Patel</strong>
                  <p>Rahul Sharma</p>
                </div>
                <div className="right">
                  <span className="amount">₹3,000</span>
                  <div className='rb'><p className="status pending">In Progress</p></div>
                 
                </div>
              </div>

              <div className="row">
                <div>
                  <strong>Tanvi Mehta</strong>
                  <p>Rahul Sharma</p>
                </div>
                <div className="right">
                  <span className="amount">₹3,500</span>
                   <div className='rb'><p className="status pending">Completed</p></div>
                
                </div>
              </div>
            </div>
            <div className="box1">
              <h3>Top Celebrities</h3>

              <div className="row celebrity">
                <div className="profile">
                  <img src={img1} alt="" className='rk' />
                  <div>
                    <strong>Rajesh Kumar</strong>
                    <p>Actors</p>
                  </div>
                </div>
                <div className='n1'>
                  <span className="bookings">289 bookings</span>
                  <p className='t1'>$5,000</p>
                </div>
              </div>

              <div className="row celebrity">
                <div className="profile">
                  <img src={img2} alt="" className='rk' />
                  <div>
                    <strong>Priya Sharma</strong>
                    <p>Actors</p>
                  </div>
                </div>
                <div className='n1'>
                  <span className="bookings">289 bookings</span>
                  <p className='t1'>$7,000</p>
                </div>
              </div>

              <div className="row celebrity">
                <div className="profile">
                  <img src={img3} alt="" className='rk' />
                  <div>
                    <strong>Arjun Singh</strong>
                    <p>Actors</p>
                  </div>
                </div>
                <div className='n1'>
                  <span className="bookings">289 bookings</span>
                  <p className='t1'>$8,000</p>
                </div>
              </div>

              <div className="row celebrity">
                <div className="profile">
                  <img src={img4} alt="" className='rk' />
                  <div>
                    <strong>Kavya Reddy</strong>
                    <p>Actors</p>
                  </div>
                </div>
                <div className='n1'>
                  <span className="bookings">289 bookings</span>
                  <p className='t1'>$6,000</p>
                </div>
              </div>

              <div className="row celebrity">
                <div className="profile">
                  <img src={img5} alt="" className='rk' />
                  <div>
                    <strong>Meera patel</strong>
                    <p>Influencers</p>
                  </div>
                </div>
                <div className='n1'>
                  <span className="bookings">289 bookings</span>
                  <p className='t1'>$3,000</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  )

}
export default Fist