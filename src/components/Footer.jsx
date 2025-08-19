import React from 'react'

const Footer = () => {
  return (
    <div className='row bg-info-subtle p-5'>
         <div class="col-md-4">
          <h2 class="text-info">About Us</h2>
          <p class="text-dark">
            We are a company dedicated to our work and always deliver.
          </p>
          <p class="text-dark">
            With our years of experience and dedication we have been able to
            serve multiple customers around the country ensuring only quality
            reaches our customer base.Through our experienced and highly trained personel we 
             are confident in what we provide and believe in quality over quantity
          </p>
        </div>
        <div class="col-md-4">
          <h2 class="text-info">Contact Us</h2>
          <form class="text-light">
            <input
              type="email"
              placeholder="Enter your Email"
              class="form-control"
            /><br /><br />
            <textarea
              name=""
              id=""
              cols="20"
              rows="10"
              placeholder="Leave a Comment"
              class="form-control"
            ></textarea
            ><br />
            <input
              type="submit"
              value="Send Message"
              class="btn btn-outline-danger"
            />
          </form>
        </div>
        <div class="col-md-4">
          <h2 class="text-info">Stay Connected</h2>
          <a href="https://facebook.com">
          <img src="fb.png" alt="" />
          </a>{``}
          <a href="https://instagram.com">
          <img src="in.png" alt="" />
          </a>
          <a href="https://twitter.com">
          <img src="x.png" alt="" />
            
          </a>
          <p class="text-center">
            You can find us through our various social platforms with any
            concerns or inquiries and our customer service team will be with you
            shortly.
          </p>
        <br /></div><br />
        <br /><footer class="text-light bg-dark text-center" >
        <b>Developed by Me. &copy; 2024.All rights reserved</b>
      </footer>
    </div>
    
  )
}

export default Footer