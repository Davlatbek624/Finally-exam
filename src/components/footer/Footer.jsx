import React from 'react'
import logo from "../../assets/Logo (3).svg"
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <> 
      <section className='bg-[#063255]  w-full relative '>
        <div className="absolute rounded-tr-[20px] sm:block hidden left-0 bottom-0 h-35.75 w-13.25 bg-[#F58A07]"></div>
        <div className="absolute rounded-l-[20px] right-0 top-9.5 h-71.75 w-13.25 bg-[#F58A07]"></div>
        <div className="container max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between px-4 py-20 gap-10">

          <div className="flex flex-col gap-8 md:w-1/3">
            <img src={logo} alt="Logo" className='w-32 h-auto' />
            <h1 className="text-white font-semibold text-[36px] mb-8 leading-11">{t('bespoke-software-solutions')}</h1>
            <div className="social flex gap-4">
              <FaInstagram className='text-white hover:scale-105 text-[21px] transition duration-300' />
              <FaYoutube className='text-white hover:scale-105 text-[21px] transition duration-300' />
              <FaFacebookF className='text-white hover:scale-105 text-[21px] transition duration-300' />
              <FaTwitter className='text-white hover:scale-105 text-[21px] transition duration-300' />
            </div>
          </div>
          <div className="flex flex-col min-[900px]:flex-row gap-10 md:w-1/3 mt-10 md:mt-0">
            <div>
              <h3 className="text-white text-[18px]  font-semibold mb-3 text-lg">{t('company')}</h3>
              <ul className="flex flex-col gap-2 text-white text-base">

                <NavLink to={"/about"} className={({ isActive }) => `${isActive ? "text-[#F58A07]!  " : "hover:scale-105 text-[#394149]  "} text-gray-50 md:block duration-300 font-medium text-[16px] font-montserrat no-underline`}>{t('about')}</NavLink>
                <NavLink to={"/careers"} className={({ isActive }) => `${isActive ? "text-[#F58A07]!  " : "hover:scale-105 text-[#394149]  "} text-gray-50 md:block duration-300 font-medium text-[16px] font-montserrat no-underline`}>{t('careers')}</NavLink>
                <NavLink to={"/services"} className={({ isActive }) => `${isActive ? "text-[#F58A07]!  " : "hover:scale-105 text-[#394149]  "} text-gray-50 md:block duration-300 font-medium text-[16px] font-montserrat no-underline`}>{t('services')}</NavLink>
                <NavLink to={"/blog"} className={({ isActive }) => `${isActive ? "text-[#F58A07]!  " : "hover:scale-105 text-[#394149]  "} text-gray-50 md:block duration-300 font-medium text-[16px] font-montserrat no-underline`}>{t('blog')}</NavLink>
                <NavLink to={"/contact"} className={({ isActive }) => `${isActive ? "text-[#F58A07]!  " : "hover:scale-105 text-[#394149] "} text-gray-50 md:block duration-300 font-medium text-[16px] font-montserrat no-underline`}>{t('contact')}</NavLink>

              </ul>
            </div>
            <div>
              <h3 className="text-white text-[18px]  font-semibold mb-3 text-lg">{t('connect')}</h3>
              <ul className="flex flex-col gap-2  text-white  ">
                <li>hi@finsweet.com</li>
                <li>+(123) 456-7890</li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col mr-13.25 gap-4 md:w-1/3 mt-10 md:mt-0">
            <h3 className="text-white font-semibold mb-3 text-lg">{t('join-newsletter')}</h3>
            <form className="flex flex-col gap-3">
              <input type="email" placeholder={t('type')} className="rounded-full px-5 py-3 outline-none bg-white min-[380px]:max-w-85 max-w-70 " />
            </form>
              <button type="submit" className="bg-[#F58A07] text-white font-semibold rounded-full max-w-50 px-8 py-3 hover:bg-[#d97706] transition-all">{t('subscribe')}</button>
          </div>
        </div>
        <div className="container max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-4 pb-8 pt-4 gap-4 border-t border-white/10">
          <span className="text-white text-[16px]">{t('arrf')}</span>
          <div className="flex gap-6">
            <NavLink to={"/privacy"} className={({ isActive }) => `${isActive ? "text-[#F58A07]!  " : "hover:scale-105 text-[#394149]  "} text-gray-50 md:block duration-300 font-medium text-[16px] font-montserrat no-underline`}>{t('privacy')}</NavLink>
            <NavLink to={"/terms"} className={({ isActive }) => `${isActive ? "text-[#F58A07]!  " : "hover:scale-105 text-[#394149]  "} text-gray-50 md:block duration-300 font-medium text-[16px] font-montserrat no-underline`}>{t('terms')}</NavLink>
          </div>
        </div>
      </section>
    </>
  )
}
