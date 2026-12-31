import React from 'react';
import { Link } from 'react-router-dom';

function BookingIllustration() {
  return (
    <svg className="studio-hero-example" viewBox="0 0 560 400" role="img" aria-labelledby="booking-title booking-description" fill="none">
      <title id="booking-title">From search to first reply</title>
      <desc id="booking-description">An example of a guest finding a mountain cabin, picking dates on a website and receiving an automatic booking confirmation.</desc>
      <defs>
        <clipPath id="cabin-scene"><rect x="86" y="91" width="388" height="160" rx="7" /></clipPath>
        <path id="cabin-pine" d="M0 0 -11 26H-6L-15 46H-8L-19 66H-2V78H2V66H19L8 46H15L6 26H11Z" />
        <pattern id="booking-dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#91ded0" opacity=".34" />
        </pattern>
      </defs>
      <rect y="40" width="560" height="320" fill="url(#booking-dots)" />
      <g stroke="#91ded0" opacity=".48">
        <path d="M50 176V60Q50 34 76 34H404M512 222V332Q512 360 484 360H154" />
        <circle cx="409" cy="34" r="5" /><circle cx="149" cy="360" r="5" />
      </g>
      <rect x="66" y="67" width="428" height="280" rx="14" fill="#0c2524" />
      <rect x="66" y="55" width="428" height="280" rx="14" fill="#fdfaf3" />
      <path d="M86 73H235" stroke="#b9d4c8" strokeWidth="5" strokeLinecap="round" />
      <g fill="#438277">
        <circle cx="447" cy="73" r="3" /><circle cx="459" cy="73" r="3" /><circle cx="471" cy="73" r="3" />
      </g>
      <g clipPath="url(#cabin-scene)">
        <rect x="86" y="91" width="388" height="160" fill="#b9e9dc" />
        <circle cx="359" cy="147" r="33" fill="#fff9df" />
        <path d="M86 188 163 119 201 146 273 103 345 179 407 143 474 185V217H86Z" fill="#83c4b8" />
        <path d="M236 125 273 103 307 139 276 123 267 131 263 119Z" fill="#e6f9ee" />
        <path d="M86 138 163 180 218 147 296 196 393 172 474 117V230H86Z" fill="#41968a" />
        <path d="M86 157Q167 162 261 206T474 160V249H86Z" fill="#1e665d" />
        <path d="M86 228Q222 199 305 216T474 204V255H86Z" fill="#6cb2a2" />
        <path d="M86 230Q186 199 300 220L240 230 322 237 277 252H86Z" fill="#123d38" />
        <g fill="#103f39">
          <use href="#cabin-pine" transform="translate(103 129) scale(1.52)" />
          <use href="#cabin-pine" transform="translate(135 155) scale(1.05)" />
          <use href="#cabin-pine" transform="translate(161 173) scale(.72)" />
          <use href="#cabin-pine" transform="translate(436 137) scale(1.06)" />
          <use href="#cabin-pine" transform="translate(470 106) scale(1.58)" />
        </g>
        <path d="M182 215 215 167 249 215Z" fill="#e2f1d4" />
        <path d="M215 167H261L294 215H249Z" fill="#163d39" />
        <path d="M197 215 215 189 233 215Z" fill="#28675b" />
        <path d="M210 215V202H220V215" fill="#fff6cf" />
        <path d="M178 216 215 164 252 216M216 164H264L298 216" stroke="#0b302d" strokeWidth="5" strokeLinejoin="round" />
        <path d="M306 225H352M344 239H419M384 231H401M322 245H349" stroke="#d2f0db" strokeWidth="2" strokeLinecap="round" />
        <path d="M304 122q5-2 9 3 1-6 7-7m-2 17q4-2 7 2 1-4 5-5" stroke="#15534e" strokeWidth="1.7" />
      </g>
      <g fill="#0f2f2d" fontWeight="650">
        <text x="86" y="284" fontSize="24">Mountain cabin</text>
        <text x="86" y="308" fontSize="16" fontWeight="500">2 guests · 3 nights</text>
      </g>
      <g className="booking-search">
        <rect x="14" y="10" width="250" height="52" rx="26" fill="#0c2524" opacity=".23" />
        <rect x="14" y="5" width="250" height="52" rx="26" fill="#91ded0" />
        <circle cx="42" cy="29" r="8" stroke="#0f2f2d" strokeWidth="2.5" />
        <path d="m48 35 7 7" stroke="#0f2f2d" strokeWidth="2.5" strokeLinecap="round" />
        <text x="69" y="38" fontSize="20" fontWeight="600" fill="#0f2f2d">Cabins by the lake</text>
      </g>
      <g className="booking-confirmation">
        <rect x="284" y="273" width="264" height="108" rx="12" fill="#0c2524" opacity=".27" />
        <rect x="284" y="266" width="264" height="108" rx="12" fill="#91ded0" stroke="#185d56" />
        <g transform="translate(305 285)" stroke="#104c46" strokeWidth="2.4" strokeLinecap="round">
          <rect y="4" width="23" height="21" rx="4" />
          <path d="M6 1V7M17 1V7M0 11H23" />
        </g>
        <text x="344" y="307" fontSize="20" fontWeight="600" fill="#0f2f2d">12 – 15 July</text>
        <path d="M305 321H525" stroke="#5da79a" />
        <circle cx="317" cy="347" r="13" fill="#0f514a" />
        <path d="m311 347 4 4 8-9" stroke="#f0faf6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="344" y="354" fontSize="20" fontWeight="650" fill="#0f2f2d">Booking confirmed</text>
      </g>
    </svg>
  );
}


export default function BookingExample() {
  return (
    <section className="studio-booking" aria-labelledby="booking-heading">
      <div className="studio-wrap studio-section studio-split" data-studio-reveal>
        <BookingIllustration />
        <div>
          <p className="studio-label">An example from hospitality</p>
          <h2 id="booking-heading">What happens after someone clicks “Book”?</h2>
          <p>Imagine a guest looking for a cabin by a lake. They’re on a phone, comparing places, and they have three questions. Are the dates free? What’s included? When can they check in?</p>
          <p>We’d put the answers beside the date picker, show the arrival details before checkout and check availability again before taking payment.</p>
          <p>Once the reservation goes through, the guest gets arrival instructions and your calendar updates. If a payment fails, the site offers a way to retry without creating a second booking.</p>
          <Link className="studio-link" to="/services/n8n-automation">Explore workflow automation <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  );
}
