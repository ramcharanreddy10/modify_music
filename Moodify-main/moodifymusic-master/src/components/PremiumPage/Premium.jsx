import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../FooterPage/Footer';

function Premium() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "How does the Spotify Premium trial work?",
      answer: "If you’ve never had Premium before, you may be eligible for a free (or reduced rate) trial. For trials, you’ll still need to enter a valid payment method to sign up. We’ll use this to confirm your country or region and take payments if you want to keep Premium after the offer ends. We’ll send you a reminder 7 days before your trial ends. Country restrictions and Terms apply."
    },
    {
      question: "Can I cancel my subscription anytime?",
      answer: "Yes, you can cancel your Premium subscription anytime from your account settings. Your Premium will stay active until the end of your current billing cycle."
    },
    {
      question: "Is the trial available for existing users?",
      answer: "Usually, the trial is only for new users who haven’t tried Premium before. However, Spotify sometimes offers limited-time deals for returning users."
    }
  ];

  return (
    <div className='min-h-screen w-full bg-black px-4 sm:px-8 lg:px-20 py-10'>
      {/* Header */}
      <h1 className='text-4xl text-white font-bold font-roboto flex items-center gap-5 mb-10'>
        <Link to='/home'>
          <img
            src='https://w0.peakpx.com/wallpaper/601/350/HD-wallpaper-spotify-black-white.jpg'
            alt='logo'
            className='h-20 w-20 rounded-md cursor-pointer'
          />
        </Link>
        Premium
      </h1>

      {/* Pricing Cards */}
      <main className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7'>
        {/* Individual Plan */}
        <div className='bg-[#1F1F1F] rounded-lg shadow-3xl text-white font-roboto w-full'>
          <p className='bg-pink-300 rounded-br-md rounded-tl-lg text-black font-bold px-4 py-1'>₹119 for 2 months</p>
          <div className='p-5'>
            <p className='flex gap-2 text-xl items-center'>
              <img src='https://w0.peakpx.com/wallpaper/601/350/HD-wallpaper-spotify-black-white.jpg' alt='logo' className='h-5 w-5 rounded-md' />
              Premium
            </p>
            <h2 className='text-pink-300 font-bold text-3xl'>Individual</h2>
            <p className='font-bold'>₹119 for 2 months</p>
            <p className='text-sm text-[#7a7a7a]'>₹119/month after</p>
            <hr className='my-3 border-[#7a7a7a]' />
            <ul className='font-bold list-disc pl-5'>
              <li>1 Premium account</li>
              <li>Cancel anytime</li>
              <li>Subscribe or one-time payment</li>
            </ul>
            <button className='bg-pink-300 mt-4 w-full text-black text-xl font-semibold rounded-xl p-2 hover:scale-105 transition'>
              Try 2 months for ₹119
            </button>
            <button className='mt-3 w-full text-white text-xl font-semibold rounded-xl p-2 border border-white cursor-not-allowed'>
              One-time Payment
            </button>
            <p className='text-sm text-[#616161] mt-3'>
              ₹119 for 2 months, then ₹119/month. Offer only available if you haven’t tried Premium before. <span className='underline'>Terms apply.</span>
            </p>
          </div>
        </div>

        {/* Family Plan */}
        <div className='bg-[#1F1F1F] rounded-lg shadow-3xl text-white font-roboto w-full'>
          <p className='bg-sky-200 rounded-br-md rounded-tl-lg text-black font-bold px-4 py-1'>₹179 for 2 months</p>
          <div className='p-5'>
            <p className='flex gap-2 text-xl items-center'>
              <img src='https://w0.peakpx.com/wallpaper/601/350/HD-wallpaper-spotify-black-white.jpg' alt='logo' className='h-5 w-5 rounded-md' />
              Premium
            </p>
            <h2 className='text-sky-200 font-bold text-3xl'>Family</h2>
            <p className='font-bold'>₹179 for 2 months</p>
            <p className='text-sm text-[#7a7a7a]'>₹179/month after</p>
            <hr className='my-3 border-[#7a7a7a]' />
            <ul className='font-bold list-disc pl-5'>
              <li>Up to 6 Premium accounts</li>
              <li>Control explicit content</li>
              <li>Cancel anytime</li>
              <li>Subscribe or one-time payment</li>
            </ul>
            <button className='bg-sky-200 mt-4 w-full text-black text-xl font-semibold rounded-xl p-2 hover:scale-105 transition'>
              Try 2 months for ₹179
            </button>
            <button className='mt-3 w-full text-white text-xl font-semibold rounded-xl p-2 border border-white cursor-not-allowed'>
              One-time Payment
            </button>
            <p className='text-sm text-[#616161] mt-3'>
              ₹179 for 2 months, then ₹179/month. Only for families at the same address. <span className='underline'>Terms apply.</span>
            </p>
          </div>
        </div>

        {/* Duo Plan */}
        <div className='bg-[#1F1F1F] rounded-lg shadow-3xl text-white font-roboto w-full'>
          <p className='bg-yellow-300 rounded-br-md rounded-tl-lg text-black font-bold px-4 py-1'>₹149 for 2 months</p>
          <div className='p-5'>
            <p className='flex gap-2 text-xl items-center'>
              <img src='https://w0.peakpx.com/wallpaper/601/350/HD-wallpaper-spotify-black-white.jpg' alt='logo' className='h-5 w-5 rounded-md' />
              Premium
            </p>
            <h2 className='text-yellow-300 font-bold text-3xl'>Duo</h2>
            <p className='font-bold'>₹149 for 2 months</p>
            <p className='text-sm text-[#7a7a7a]'>₹149/month after</p>
            <hr className='my-3 border-[#7a7a7a]' />
            <ul className='font-bold list-disc pl-5'>
              <li>2 Premium accounts</li>
              <li>Cancel anytime</li>
              <li>Subscribe or one-time payment</li>
            </ul>
            <button className='bg-yellow-300 mt-4 w-full text-black text-xl font-semibold rounded-xl p-2 hover:scale-105 transition'>
              Try 2 months for ₹149
            </button>
            <button className='mt-3 w-full text-white text-xl font-semibold rounded-xl p-2 border border-white cursor-not-allowed'>
              One-time Payment
            </button>
            <p className='text-sm text-[#616161] mt-3'>
              ₹149 for 2 months, then ₹149/month. For couples at the same address. <span className='underline'>Terms apply.</span>
            </p>
          </div>
        </div>

        {/* Student Plan */}
        <div className='bg-[#1F1F1F] rounded-lg shadow-3xl text-white font-roboto w-full sm:col-span-2 lg:col-span-1'>
          <p className='bg-purple-300 rounded-br-md rounded-tl-lg text-black font-bold px-4 py-1'>₹59 for 2 months</p>
          <div className='p-5'>
            <p className='flex gap-2 text-xl items-center'>
              <img src='https://w0.peakpx.com/wallpaper/601/350/HD-wallpaper-spotify-black-white.jpg' alt='logo' className='h-5 w-5 rounded-md' />
              Premium
            </p>
            <h2 className='text-purple-300 font-bold text-3xl'>Student</h2>
            <p className='font-bold'>₹59 for 2 months</p>
            <p className='text-sm text-[#7a7a7a]'>₹59/month after</p>
            <hr className='my-3 border-[#7a7a7a]' />
            <ul className='font-bold list-disc pl-5'>
              <li>1 verified Premium account</li>
              <li>Discount for eligible students</li>
              <li>Cancel anytime</li>
              <li>Subscribe or one-time payment</li>
            </ul>
            <button className='bg-purple-300 mt-4 w-full text-black text-xl font-semibold rounded-xl p-2 hover:scale-105 transition'>
              Try 2 months for ₹59
            </button>
            <button className='mt-3 w-full text-white text-xl font-semibold rounded-xl p-2 border border-white cursor-not-allowed'>
              One-time Payment
            </button>
            <p className='text-sm text-[#616161] mt-3'>
              ₹59 for 2 months, then ₹59/month. Only for verified students. <span className='underline'>Terms apply.</span>
            </p>
          </div>
        </div>
      </main>

      {/* FAQ Section */}
      <div className='text-white text-center mt-16'>
        <h1 className='text-4xl font-bold'>Questions?</h1>
        <p className='font-semibold'>We’ve got answers.</p>
        <p>For more, visit our <a href='https://support.spotify.com' className='underline'>Support Site</a></p>

        <section className='mt-7 max-w-2xl w-full mx-auto text-left'>
          {faqs.map((item, index) => (
            <div key={index} className='mb-4'>
              <div 
                onClick={() => setActiveIndex(activeIndex === index ? null : index)} 
                className='flex justify-between items-center cursor-pointer bg-[#1F1F1F] p-4 rounded-md'
              >
                <p className='font-bold text-lg'>{item.question}</p>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className='w-6 h-6'
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={activeIndex === index ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"}
                  />
                </svg>
              </div>
              {activeIndex === index && (
                <p className='text-md font-light mt-2 bg-[#6a6a6a] p-3 rounded-md'>
                  {item.answer}
                </p>
              )}
            </div>
          ))}
        </section>
      </div>

      <Footer />
    </div>
  );
}

export default Premium;
