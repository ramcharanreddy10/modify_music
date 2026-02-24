import React from 'react';
import { GlobeAltIcon } from '@heroicons/react/24/solid';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#1F1F1F] text-white px-6 py-12 mt-20">
      {/* Top Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8">
        {/* Logo */}
        <div className="col-span-2 sm:col-span-1">
          <Link to='/home'>
            <img
              src="https://w0.peakpx.com/wallpaper/601/350/HD-wallpaper-spotify-black-white.jpg"
              alt="Spotify Logo"
              className="w-16 h-16 mb-6 rounded-full cursor-pointer object-cover"
            />
          </Link>
        </div>

        {/* Columns */}
        <div>
          <h4 className="text-gray-400 uppercase text-sm mb-2">Company</h4>
          <ul className="space-y-2 text-sm">
            <li className="cursor-pointer hover:underline">About</li>
            <li className="cursor-pointer hover:underline">Jobs</li>
            <li className="cursor-pointer hover:underline">For the Record</li>
          </ul>
        </div>

        <div>
          <h4 className="text-gray-400 uppercase text-sm mb-2">Communities</h4>
          <ul className="space-y-2 text-sm">
            <li className="cursor-pointer hover:underline">For Artists</li>
            <li className="cursor-pointer hover:underline">Developers</li>
            <li className="cursor-pointer hover:underline">Advertising</li>
            <li className="cursor-pointer hover:underline">Investors</li>
            <li className="cursor-pointer hover:underline">Vendors</li>
          </ul>
        </div>

        <div>
          <h4 className="text-gray-400 uppercase text-sm mb-2">Useful Links</h4>
          <ul className="space-y-2 text-sm">
            <li className="cursor-pointer hover:underline">Support</li>
            <li className="cursor-pointer hover:underline">Web Player</li>
            <li className="cursor-pointer hover:underline">Free Mobile App</li>
          </ul>
        </div>

        <div>
          <h4 className="text-gray-400 uppercase text-sm mb-2">Moodify Plans</h4>
          <ul className="space-y-2 text-sm">
            <Link to='/premium'><li className="cursor-pointer hover:underline">Premium Individual</li></Link>
            <Link to='/premium'><li className="cursor-pointer hover:underline">Premium Duo</li></Link>
            <Link to='/premium'><li className="cursor-pointer hover:underline">Premium Family</li></Link>
            <Link to='/premium'><li className="cursor-pointer hover:underline">Premium Student</li></Link>
            <Link to='/premium'><li className="cursor-pointer hover:underline">Spotify Free</li></Link>
          </ul>
        </div>
      </div>

      {/* Social Icons */}
      <div className="flex items-center justify-center gap-6 mt-10 flex-wrap">
        {[
          {
            href: 'https://www.instagram.com',
            img: 'https://img.icons8.com/ios-filled/50/ffffff/instagram-new.png',
            alt: 'Instagram'
          },
          {
            href: 'https://twitter.com',
            img: 'https://img.icons8.com/ios-filled/50/ffffff/twitterx.png',
            alt: 'Twitter X'
          },
          {
            href: 'https://www.facebook.com',
            img: 'https://img.icons8.com/ios-filled/50/ffffff/facebook.png',
            alt: 'Facebook'
          }
        ].map((social, index) => (
          <a
            key={index}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#2a2a2a] p-3 rounded-full hover:bg-[#3f3f3f] transition-all"
          >
            <img src={social.img} alt={social.alt} className="w-5 h-5" />
          </a>
        ))}
      </div>

      {/* Location & Copyright */}
      <div className="flex flex-col md:flex-row justify-between items-center mt-12 text-sm text-gray-400 gap-4 px-4">
        <div className="flex items-center gap-2">
          <GlobeAltIcon className="w-5 h-5" />
          <p className="cursor-not-allowed">India (English)</p>
        </div>
        <p>© 2025 Moodify RP_7</p>
      </div>

      {/* Legal Links */}
      <div className="flex flex-wrap justify-center mt-6 gap-4 text-sm text-gray-400 px-4 text-center">
        {[
          'Legal',
          'Safety & Privacy Center',
          'Privacy Policy',
          'Cookies',
          'About Ads',
          'Accessibility'
        ].map((item, i) => (
          <p key={i} className="cursor-pointer hover:underline">{item}</p>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
