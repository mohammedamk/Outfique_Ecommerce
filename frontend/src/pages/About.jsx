
import React from 'react'
import Title from '../components/Title';
import NewsletterBox from '../components/NewsletterBox';
import { assets } from '../assets/assets';

const About = () => {
  return (
    <div>
      {/* Section Heading */}
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      {/* About Section */}
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="About Us" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>
            Outfique is your one-stop destination for stylish apparel for men, women, and kids. 
            We focus on providing high-quality products that combine comfort, trend, and affordability.
          </p>
          <p>
            Since our inception, we have been curating collections that cater to diverse tastes and occasions. 
            Our mission is to make online shopping easy, enjoyable, and reliable for everyone.
          </p>
          <b className='text-gray-800'>Our Mission</b>
          <p>
            To empower our customers with a wide selection of premium products, seamless shopping experience, and excellent service, 
            making style accessible and enjoyable for all.
          </p>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Premium Quality:</b>
          <p className='text-gray-600'>Every product is carefully selected to ensure it meets our high-quality standards.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Easy & Convenient Shopping:</b>
          <p className='text-gray-600'>Our platform is user-friendly, making browsing, ordering, and delivery seamless.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Support:</b>
          <p className='text-gray-600'>Our team is dedicated to providing assistance and ensuring your satisfaction every step of the way.</p>
        </div>
      </div>

      {/* Newsletter Section */}
      <NewsletterBox />
    </div>
  )
}

export default About;
