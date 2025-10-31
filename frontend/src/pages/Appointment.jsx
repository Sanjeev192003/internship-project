import React, { useState } from 'react';
import '../pages/About.css';
import Navbars from '../component/Navbars';
import aboutimg from '../images/about1.png';
import { appoint } from '../api/Api';

export default function About() {
  const [form, setForm] = useState({
    firstName: '',
    doctor: '',
    gender: '',
    age: '',
    time: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    console.log(e.target.value);
  };

  const clickSubmit = (e) => {
    e.preventDefault();
    appoint(form)
    console.log(form);

    setForm({
      firstName: '',
      doctor: '',
      gender: '',
      age: '',
      time: '',
      email: '',
      message: '',
    })
  };

  

  return (
    <div>
      <Navbars />
  
      <section className="about-area">
        <img src={aboutimg} alt="About" />
        {/* ...content... */}
         <div className="">
        <div className="">
            <div className="">
                <div className="">
                    <h4>Second Abundantly<br />
                    Move That Cattle Perform<br />
                    Appen Land</h4>
                    <h6>Give their their without moving were stars called so divide in female be moving night may fish him</h6>
                    <p>Give their their without moving were stars called so divide female be moving night may fish him own male vreated great Give their their without moving were. Stars called so divide female moving night may fish him own male created great opportunity deal.</p>

                    <a className="link_one" href="#">learn more</a>
                
                </div>
            </div>
        </div>
    </div>
      </section>
      <hr />
      <div className="containerone">
        {/* FAQ Section */}
        <div className="faq">
          <h2>Have Some Questions?</h2>

            <div className="containerone">
    {/* <!-- FAQ Section --> */}
    <div className="faq">
      <h2>Have Some Questions?</h2>

      <div className="accordion">
        <div className="accordion-header">
          God male gathering them it female which green cattle?
          <span>+</span>
        </div>
        <div className="accordion-content">
          Great day without sixth a lesser beginning. Their thing abundantly air moving saw fruitful lesser god. 
          Sea abundantly blessed life set. Land. Lights divided man in deep in open upon.
        </div>
      </div>

      <div className="accordion">
        <div className="accordion-header">
          Moving creepth moved upon man grass two days?
          <span>+</span>
        </div>
        <div className="accordion-content">
          Blessed life set land. Lights divided man in deep open upon.
        </div>
      </div>

      <div className="accordion">
        <div className="accordion-header">
          Saw isn't likeness beginning yielding land days she?
          <span>+</span>
        </div>
        <div className="accordion-content">
          Grass creeping fruitful set land. Blessed lights divided man in deep.
        </div>
      </div>

      
      <div className="accordion">
        <div className="accordion-header">
          Saw isn't likeness beginning yielding land days she?
          <span>+</span>
        </div>
        <div className="accordion-content">
          Grass creeping fruitful set land. Blessed lights divided man in deep.
        </div>
      </div>


      
      <div className="accordion">
        <div className="accordion-header">
          Saw isn't likeness beginning yielding land days she?
          <span>+</span>
        </div>
        <div className="accordion-content">
          Grass creeping fruitful set land. Blessed lights divided man in deep.
        </div>
      </div>


      
      <div className="accordion">
        <div className="accordion-header">
          Saw isn't likeness beginning yielding land days she?
          <span>+</span>
        </div>
        <div className="accordion-content">
          Grass creeping fruitful set land. Blessed lights divided man in deep.
        </div>
      </div>

          {/* ...accordions... */}
        </div>

        {/* Appointment Form */}
        <div className="appointment">
          <h2>Make An Appointment</h2>
          <form onSubmit={clickSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              required
            />

            <select
              id="doctor"
              style={{ height: '47px' }}
              value={form.doctor}
              name="doctor"
              onChange={handleChange}
              required
            >
              <option value="" disabled>
                Choose the doctor
              </option>
              <option value="surya">Surya</option>
              <option value="sanjeev">Sanjeev</option>
              <option value="prabha">Prabha</option>
              <option value="deva">Deva</option>
              <option value="mithun">Mithun</option>
            </select>

            <select
              id="gender"
              style={{ height: '47px' }}
              value={form.gender}
              name="gender"
              onChange={handleChange}
              required
            >
              <option value="" disabled>
                Gender
              </option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>

            <input
              type="number"
              placeholder="Your Age"
              value={form.age}
              name="age"
              onChange={handleChange}
              required
            />

            <input
              type="datetime-local"
              value={form.time}
              placeholder="Date and Time"
              name="time"
              onChange={handleChange}
            />

            <input
              type="email"
              value={form.email}
              placeholder="Your Email"
              name="email"
              onChange={handleChange}
              required
            />

            <textarea
              placeholder="Message"
              name="message"
              value={form.message}
              onChange={handleChange}
            ></textarea>

            <button type="submit">Make An Appointment</button>
          </form>
        </div>
      </div>
    </div>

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
  
  );
}
