import React, { useState } from 'react'
import { useTranslation } from 'react-i18next';
import { FaBars, FaChevronDown } from "react-icons/fa"
import { Link, NavLink } from 'react-router-dom'
import logo from "../../assets/Logo (2).svg"
export default function Header() {
  const [open, setOpen] = useState(false)
  
  const { t, i18n } = useTranslation();

  const changelanguage = (e) => {
    i18n.changeLanguage(e.target.value)
  }
  return (
    <nav className="w-full bg-white  sticky top-0 z-40">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 px-4 py-4 md:py-4">
        <NavLink to={"/"} className=''>
          <img src={logo} alt="Logo" />
        </NavLink>
        <div className="flex gap-10 items-center">

          <div className="block max-[780px]:hidden">
            <div className="flex gap-6">
              <NavLink to={"/about"} className={({ isActive }) => `${isActive ? "text-[#F58A07]! underline! " : "hover:scale-105 text-[#394149]  "}  md:block duration-300 font-medium text-[16px] font-montserrat no-underline`}>{t('about')}</NavLink>
              <NavLink to={"/careers"} className={({ isActive }) => `${isActive ? "text-[#F58A07]! underline! " : "hover:scale-105 text-[#394149]  "}  md:block duration-300 font-medium text-[16px] font-montserrat no-underline`}>{t('careers')}</NavLink>
              <NavLink to={"/services"} className={({ isActive }) => `${isActive ? "text-[#F58A07]! underline! " : "hover:scale-105 text-[#394149]  "}  md:block duration-300 font-medium text-[16px] font-montserrat no-underline`}>{t('services')}</NavLink>
              <NavLink to={"/blog"} className={({ isActive }) => `${isActive ? "text-[#F58A07]! underline! " : "hover:scale-105 text-[#394149]  "}  md:block duration-300 font-medium text-[16px] font-montserrat no-underline`}>{t('blog')}</NavLink>
              <NavLink to={"/contact"} className={({ isActive }) => `${isActive ? "text-[#F58A07]! underline! " : "hover:scale-105 text-[#394149] "}  md:block duration-300 font-medium text-[16px] font-montserrat no-underline`}>{t('contact')}</NavLink>
            </div>
          </div>
          <div className="flex gap-6">
            <button className=" min-[995px]:block hidden rounded-[31px]  px-8 py-4.25 bg-[#F58A071A] text-[#F58A07] border-none transform duration-300 hover:text-orange-100 hover:bg-[#F58A07]  text-[16px] font-semibold cursor-pointer">{t('clone-proct')}</button>
            <button
              className=" max-[780px]:block text-2xl p-1 rounded duration-300 hidden hover:bg-gray-300"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              <FaBars />
            </button>
            {/* <div className="relative"> */}
              <select onChange={changelanguage} className=" hidden min-[780px]:block duration-300 text-orange-400 hover:text-orange-600 hover:scale-105 text-[16px] font-semibold cursor-pointer">
                <option value="en">{t("english")}</option>
                <option value="uz">{t("uzbek")}</option>
                <option value="ru">{t("russian")}</option>
              </select>
              {/* <FaChevronDown className=' absolute top-0 right-0 translate-y-1/2 text-[#F58A07] group-hover:text-orange-100 min-[780px]:block hidden' /> */}

            {/* </div> */}
          </div>
          {open && (
            <>
              <div className="flex min-[780px]:hidden p-5">
                <div onClick={() => setOpen(false)} className="w-5/12 bg-black/70 h-screen fixed top-0 right-0"></div>
                <div className="h-screen left-0 top-0 fixed w-7/12 bg-blue-300 border-t">
                  <NavLink onClick={() => setOpen(false)} to={"/"} className='p-2'>
                    <img src={logo} alt="Logo" />
                  </NavLink>
                  <div className="flex flex-col mt-10 gap-4 ">
                    <NavLink onClick={() => setOpen(false)} to={"/about"} className={({ isActive }) => `${isActive ? "text-[#F58A07]! underline! " : "hover:scale-105 text-[#394149]  "} text-gray-950 px-4 py-2 duration-300 font-medium text-[16px] font-montserrat no-underline`}>{t('about')}</NavLink>
                    <NavLink onClick={() => setOpen(false)} to={"/careers"} className={({ isActive }) => `${isActive ? "text-[#F58A07]! underline! " : "hover:scale-105 text-[#394149]  "} text-gray-950 px-4 py-2 duration-300 font-medium text-[16px] font-montserrat no-underline`}>{t('careers')}</NavLink>
                    <NavLink onClick={() => setOpen(false)} to={"/services"} className={({ isActive }) => `${isActive ? "text-[#F58A07]! underline! " : "hover:scale-105 text-[#394149]  "} text-gray-950 px-4 py-2 duration-300 font-medium text-[16px] font-montserrat no-underline`}>{t('services')}</NavLink>
                    <NavLink onClick={() => setOpen(false)} to={"/blog"} className={({ isActive }) => `${isActive ? "text-[#F58A07]! underline! " : "hover:scale-105 text-[#394149]  "} text-gray-950 px-4 py-2 duration-300 font-medium text-[16px] font-montserrat no-underline`}>{t('blog')}</NavLink>
                    <NavLink onClick={() => setOpen(false)} to={"/contact"} className={({ isActive }) => `${isActive ? "text-[#F58A07]! underline! " : "hover:scale-105 text-[#394149] "} text-gray-950 px-4 py-2 duration-300 font-medium text-[16px] font-montserrat no-underline`}>{t('contact')}</NavLink>

                  </div>
                  <div className="flex mx-4 bg-white p-1 mt-70 bottom-0 rounded-xl ">
                    <button
                      onClick={() => i18n.changeLanguage('uz')}
                      className={`flex-1 py-1.75 rounded-lg text-sm font-bold transition-all duration-300 ${i18n.language === 'uz'
                        ? "bg-[#F58A07] text-white shadow-md scale-105"
                        : "text-orange-300 hover:text-[#F58A07]"
                        }`}
                    >
                      UZ
                    </button>
                    <button
                      onClick={() => i18n.changeLanguage('ru')}
                      className={`flex-1 py-1.75 rounded-lg text-sm font-bold transition-all duration-300 ${i18n.language === 'ru'
                        ? "bg-[#F58A07] text-white shadow-md scale-105"
                        : "text-orange-300 hover:text-[#F58A07]"
                        }`}
                    >
                      RU
                    </button>
                    <button
                      onClick={() => i18n.changeLanguage('en')}
                      className={`flex-1 py-1.75 rounded-lg text-sm font-bold transition-all duration-300 ${i18n.language === 'en'
                        ? "bg-[#F58A07] text-white shadow-md scale-105"
                        : "text-orange-300 hover:text-[#F58A07]"
                        }`}
                    >
                      EN
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
