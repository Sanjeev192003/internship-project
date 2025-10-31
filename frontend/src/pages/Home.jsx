import React from 'react'
import '../pages/Home.css'
import Navbars from '../component/Navbars'
import Card from 'react-bootstrap/Card'
import hhh from '../images/doctor1.jpg'
import doctor1 from '../images/doc2.jpeg'
import douctorphoto from'../images/doc2.jpeg'

import { useEffect } from 'react'
import { appointment } from '../api/Api'
import { useState } from 'react'



export default function Home() {

  const [listData,setListData] = useState([])


   const fechdata = async() => {
     let result = await appointment()
     setListData(result.data)
     console.log("sdfg",result)
   }
  
   useEffect(() =>{
    fechdata()
   },[])
   
   console.log("bvc",listData)

  return (
    <div>
         <Navbars/>
        
          {/* <img src={doctor} style={{ width: "100%", height: "100%" }} ></img>  */}
            <div className="imges">
        <section className="one">
        <div className="two">
          <h1>Making Health Care Better Together</h1>
          <p>
            Also you dry creeping beast multiply fourth abundantly our itself signs bring our. 
            Won form living. Whose dry you seasons divide given gathering great in whose 
            you'll greater let live in form beast sinthete better together these place 
            absolute right.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Make An Appointment</button>
            <button className="btn-outline">View Department</button>
          </div>
        </div>
      </section>
     </div>
   

   {/* our service */}

   <div className='cardbackground' >
  <center className='cen'> <h1>Our Servises</h1></center> 
    <div className='container1'>
     <Card style={{ width: '20rem' }}>
      <Card.Img variant="top" src={hhh} />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
      </Card.Body>
    </Card>
    
     <Card style={{ width: '20rem' }}>
      <Card.Img variant="top" src={hhh} />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
      </Card.Body>
    </Card>
    
     <Card style={{ width: '20rem' }}>
      <Card.Img variant="top" src={hhh} />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
      </Card.Body>
    </Card>
    
     <Card style={{ width: '20rem' }}>
      <Card.Img variant="top" src={hhh} />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
      </Card.Body>
    </Card>
    </div>    
    </div>
     <center className='cen1'> <h1>Today Appointment List</h1></center>
  
    <div className='card-container'>
  {listData.map((values, index) => (
    <div key={index} className='appoint_card'>
      <img
        src={doctor1}
        alt="Doctor"
        style={{
          borderRadius: "50%",
          boxShadow: 'rgba(99, 99, 99, 0.2) 0px 2px 8px 0px',
        }}
      />
      <div className='doc-details'>
        <h4>{values.doctor}</h4>
        <div>{values.time}</div>
        <div>{values.email}</div>
        <div>{values.firstName}</div>
      </div>
    </div>
  ))}
</div>



      
{/* <!-- ===== Footer Section ===== --> */}
<footer class="footer">
  <div class="footer-container">
    <div class="footer-column">
      <h4>Top Products</h4>
      <ul>
        <li><a href="#">Managed Website</a></li>
        <li><a href="#">Manage Reputation</a></li>
        <li><a href="#">Power Tools</a></li>
        <li><a href="#">Marketing Service</a></li>
      </ul>
    </div>

    <div class="footer-column">
      <h4>Quick Links</h4>
      <ul>
        <li><a href="#">Jobs</a></li>
        <li><a href="#">Brand Assets</a></li>
        <li><a href="#">Investor Relations</a></li>
        <li><a href="#">Terms of Service</a></li>
      </ul>
    </div>

    <div class="footer-column">
      <h4>Features</h4>
      <ul>
        <li><a href="#">Jobs</a></li>
        <li><a href="#">Brand Assets</a></li>
        <li><a href="#">Investor Relations</a></li>
        <li><a href="#">Terms of Service</a></li>
      </ul>
    </div>

    <div class="footer-column">
      <h4>Resources</h4>
      <ul>
        <li><a href="#">Guides</a></li>
        <li><a href="#">Research</a></li>
        <li><a href="#">Experts</a></li>
        <li><a href="#">Agencies</a></li>
      </ul>
    </div>

    <div class="footer-column newsletter">
      <h4>Newsletter</h4>
      <p>You can trust us. we only send promo offers,</p>
      <form class="newsletter-form">
        <input type="email" placeholder="Your Email Address" required/>
        <button type="submit">→</button>
      </form>
    </div>
  </div>

  <div class="footer-bottom">
    <p>Copyright ©2025 All rights reserved | This template is made with <span>♥</span> by <a href="#">Colorlib</a></p>
    <div class="social-links">
      <a href="#"><i class="fab fa-facebook-f"></i></a>
      <a href="#"><i class="fab fa-twitter"></i></a>
      <a href="#"><i class="fab fa-dribbble"></i></a>
      <a href="#"><i class="fab fa-linkedin-in"></i></a>
    </div>
  </div>
</footer>



 </div>  

  )
}


        

