import React from 'react'
import logo from "../../assets/image (4).png"
import logo4 from "../../assets/Logo (4).svg"
import logo5 from "../../assets/Logo (5).svg"
import logo6 from "../../assets/Logo (6).svg"
import image5 from "../../assets/Image (5).png"
import image6 from "../../assets/Image (6).png"
import image7 from "../../assets/Image (7).png"
import jingalo from '../../assets/jingalo.png'
import ochkili from '../../assets/ochkili.png'
import user from '../../assets/user.png'
import kulgan from '../../assets/kulgan.png'
import kofeli from '../../assets/kofeli.png'
import ribbon from '../../assets/Ribbon.png'

import { useTranslation } from 'react-i18next';
import { IoLayersOutline } from 'react-icons/io5'
import { FaMagic, FaRegHeart } from 'react-icons/fa'

export default function Home() {
  const { t } = useTranslation();
  const data = [
    { img: image5, title: t("business-strategy"), desc: t("we-help-desc"), link: t("learn-more") },
    { img: image6, title: t("digitalization"), desc: t("we-help-desc"), link: t("learn-more") },
    { img: image7, title: t("risk-assessment"), desc: t("we-help-desc"), link: t("learn-more") }
  ]
  const data2 = [
    { icon: <IoLayersOutline className="text-[#F58A07] text-[34px] " />, title: t("invoicing"), desc: t("we-help-desc") },
    { icon: <FaMagic className="text-[#F58A07] text-[34px] " />, title: t("support"), desc: t("we-help-desc") },
    { icon: <FaRegHeart className="text-[#F58A07] text-[34px] " />, title: t("surveying"), desc: t("we-help-desc") },
  ]
  const data3 = [
    { img: image5, title: t("why-digitalize"), desc: t("we-help-desc"), link: t("learn-more") },
    { img: image6, title: t("our-internal-process"), desc: t("we-help-desc"), link: t("learn-more") },
    { img: image7, title: t("helping-next-generation"), desc: t("we-help-desc"), link: t("learn-more") }
  ]
  return (
    <>
      <section className="w-full relative bg-[#DCEAF5] pt-20 pb-36.5">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="md:w-1/2 w-full">
            <h1 className="text-[#1D3444] font-semibold mb-3 leading-18 text-center md:text-left text-[32px] min-[400px]:text-[48px] min-[640px]:text-[64px]">{t("prosper")}</h1>
            <p className="text-[#5B5B5B] text-lg font-medium leading-7.5 mb-8 text-center md:text-left text-[14px] min-[400px]:text-[16px] min-[640px]:text-lg">{t("lorem-tristique")}</p>
            <div className="flex flex-col min-[400px]:flex-row gap-2 mb-14 items-center md:items-start justify-center md:justify-start">
              <button className="rounded-full px-8 py-4.5 text-white bg-[#F58A07] hover:text-[#F58A07] border-none transform duration-300 hover:bg-transparent text-[16px] font-semibold cursor-pointer w-full min-[400px]:w-auto">{t("see-services")}</button>
              <button className="rounded-full px-8 py-4.5 text-[#1D3444] bg-transparent hover:text-white border-none transform duration-300 hover:bg-[#1D3444] text-[16px] font-semibold cursor-pointer w-full min-[400px]:w-auto">{t("see-all-services")}</button>
            </div>
            <p className='text-lg leading-7.5 font-normal mb-4.5 text-[#39414980] text-center md:text-left text-[14px] min-[400px]:text-[16px] min-[640px]:text-lg'>{t("worked-with")}</p>
            <div className="flex flex-col min-[400px]:flex-row gap-6 min-[400px]:gap-11 items-center md:items-start justify-center md:justify-start">
              <img src={logo4} alt="Logo" className='hover:scale-105 duration-300 w-20 min-[400px]:w-24 min-[640px]:w-auto' />
              <img src={logo5} alt="Logo" className='hover:scale-105 duration-300 w-20 min-[400px]:w-24 min-[640px]:w-auto' />
              <img src={logo6} alt="Logo" className='hover:scale-105 duration-300 w-20 min-[400px]:w-24 min-[640px]:w-auto' />
            </div>
          </div>
        </div>
        <img src={logo} alt="Logo" className='w-full md:max-w-2/3 h-auto min-[1400px]:absolute top-auto min-[1400px]:bottom-0 right-0 mt-8 md:mt-0' />
      </section>
      <section className='w-full bg-white'>
        <div className="container max-w-7xl mx-auto px-4 py-24">
          <h2 className="text-[#1D3444] max-w-196.25 font-semibold text-3xl min-[900px]:leading-14 min-[500px]:text-4xl min-[900px]:text-5xl mb-4 text-center md:text-left">{t("we-help")}</h2>
          <p className="text-[#5B5B5B]  text-[18px] min-[500px]:text-lg font-medium leading-7.5 mb-12 text-center md:text-left max-w-3xl mx-auto md:mx-0">{t("we-help-desc")}</p>
          <div className="flex flex-col min-[900px]:flex-row gap-8 min-[900px]:gap-6 items-center min-[900px]:items-stretch justify-center min-[900px]:justify-between">
            {data.map((item, idx) => (
              <div key={idx} className="flex flex-col w-full min-[500px]:w-100 min-[900px]:w-1/3 bg-white rounded-2xl shadow-none  p-0 min-[900px]:p-4 mx-auto min-[900px]:mx-0">
                <img src={item.img} alt={item.title} className="rounded-xl w-full h-60  mb-8" />
                <h3 className="text-[#1D3444] font-medium text-xl mb-4.25">{item.title}</h3>
                <p className="text-[#5B5B5B] text-[16px] leading-7 font-medium mb-6">{item.desc}</p>
                <a href="#" className="text-[#F58A07] font-medium text-[16px] flex items-center gap-2 hover:underline w-fit">{item.link} <span className="text-lg">→</span></a>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className='w-full bg-[#DCEAF5]'>
        <div className="container max-w-7xl mx-auto px-4  py-24">
          <div className="flex max-[920px]:flex-col mb-16 gap-10 w-full">
            <h1 className="text-[#1D3444]  font-semibold mb-3 min-[920px]:w-161 text-center md:text-left text-[28px] min-[400px]:text-[32px] min-[640px]:text-[36px]">{t("building-solution")}</h1>
            <p className="text-[#5B5B5B] text-lg font-medium min-[920px]:w-155 leading-7.5 mb-8 text-center md:text-left">{t("building-solution-desc")}</p>
          </div>
          <div className="flex max-[920px]:flex-col gap-6">
            {data2.map((item, idx) => (
              <div key={idx} className="max-w-100.25 bg-white flex flex-col max-[600px]:max-w-full max-[920px]:mx-auto p-10 rounded-[20px]">
                <span className=' mb-8 '>{item.icon}</span>
                <h1 className='text-[#0D1317] font-semibold text-xl mb-4'>{item.title}</h1>
                <p className="text-[#5B5B5B] text-[16px] leading-7 font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="w-full bg-white">
        <div className="container max-w-7xl mx-auto px-4 py-24 flex flex-col min-[900px]:flex-row gap-12 items-center min-[900px]:items-stretch justify-center min-[900px]:justify-between">
          <div className="flex-1 flex flex-col justify-center">
            <h2 className="text-[#1D3444] font-semibold text-3xl min-[500px]:text-4xl min-[900px]:text-5xl mb-4 text-center min-[900px]:text-left">{t("energy-startup")}</h2>
            <p className="text-[#5B5B5B] text-base min-[500px]:text-lg font-medium leading-7.5 mb-10 text-center min-[900px]:text-left max-w-2xl mx-auto min-[900px]:mx-0">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et, mattis purus. Vivamus commodo suscipit tellus et pellentesque.</p>
            <div className="flex flex-col min-[500px]:flex-row gap-8 min-[900px]:gap-16 items-center min-[900px]:items-start justify-center min-[900px]:justify-start">
              <div className="flex flex-col items-center min-[500px]:items-start">
                <span className="text-[#F58A07] font-bold text-2xl min-[500px]:text-3xl mb-2">15+</span>
                <span className="text-[#1D3444] font-semibold text-lg mb-1">{t("awards-received")} </span>
                <span className="text-[#5B5B5B] text-base text-center min-[500px]:text-left">Lorem ipsum dolor sit amet, consectetur adipiscin. Curabitur sit amet eros elit et.</span>
              </div>
              <div className="flex flex-col items-center min-[500px]:items-start">
                <span className="text-[#F58A07] font-bold text-2xl min-[500px]:text-3xl mb-2">500+</span>
                <span className="text-[#1D3444] font-semibold text-lg mb-1">{t("clients-served")}</span>
                <span className="text-[#5B5B5B] text-base text-center min-[500px]:text-left">Lorem ipsum dolor sit amet, consectetur adipiscin. Curabitur sit amet eros elit et.</span>
              </div>
            </div>
          </div>
          <div className="flex-1 flex justify-center items-center">
            <img src={jingalo} alt="Woman smiling" className="relative z-10 rounded-2xl w-full max-w-100 min-[900px]:max-w-120" />
          </div>
        </div>
      </section>
      <section className="w-full bg-white">
        <div className="container max-w-7xl bg-[#DCEAF5] mx-auto max-[]: rounded-[20px]  mt-4 mb-32 p-12 max-[1320px]:overflow-hidden relative">
          <img src={ribbon} alt="Ribbon" className='absolute -top-4 -right-4 ' />
          <div className="flex max-[670px]:flex-col mb-20 gap-5">
            <button className='rounded-[31px] py-2 px-6 text-[#F58A07] bg-white '>{t("business-strategy")} </button>
            <button className='rounded-[31px] py-2 px-6 text-[#A8BCCC] border-[#A8BCCC] border hover:bg-white duration-300'>{t("digitalization")} </button>
            <button className='rounded-[31px] py-2 px-6 text-[#A8BCCC] border-[#A8BCCC] border hover:bg-white duration-300'>{t("risk-assessment")} </button>

          </div>
          <div className="flex flex-col min-[900px]:flex-row gap-12 items-center min-[900px]:items-stretch justify-center min-[900px]:justify-between">

            <div className="flex-1 flex flex-col justify-center">
              <h2 className="text-[#0D1317] font-semibold text-3xl min-[500px]:text-4xl min-[900px]:text-5xl mb-4 text-center min-[900px]:text-left">{t("helping-clients")}</h2>
              <p className="text-[#5B5B5B] text-base min-[500px]:text-lg font-medium leading-7.5 mb-10 text-center min-[900px]:text-left max-w-2xl mx-auto min-[900px]:mx-0">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et, mattis purus. Vivamus commodo suscipit tellus et pellentesque.

                <br /> <br /> <br />Mattis purus. Vivamus commodo suscipit tellus et pellent. Curabitur sit amet eros blan esque. </p>
              <div className="flex flex-col min-[500px]:flex-row gap-4 min-[900px]:gap-8 items-center min-[900px]:items-start justify-center min-[900px]:justify-start">
                <button className="rounded-full px-8 py-4.5 text-[#F58A07] bg-transparent border-none duration-300 hover:bg-[#F58A07] hover:text-white font-semibold cursor-pointer w-full min-[500px]:w-auto">{t("see-all-services-2")}</button>
              </div>
            </div>
            <div className="flex-1 flex justify-center items-center relative">
              <img src={ochkili} alt="Business strategy" className="relative z-10 rounded-2xl w-full max-w-100 min-[900px]:max-w-120" />
            </div>
          </div>
        </div>
      </section>
      <section className="w-full flex flex-col min-[900px]:flex-row bg-[#F58A07]">
        <img
          src={kofeli}
          alt=""
          className="w-full min-[900px]:w-1/2 object-cover"
        />

        <div className="w-full min-[900px]:w-1/2 flex items-center justify-center py-16 px-6 min-[900px]:py-24 min-[900px]:px-12">
          <div className="max-w-140 w-full flex flex-col items-center min-[900px]:items-start">

            <h2 className="text-white font-bold leading-tight text-center min-[900px]:text-left text-3xl min-[500px]:text-4xl min-[900px]:text-5xl mb-4">
              {t("energy-startup")}
            </h2>

            <button className="rounded-full w-fit px-10 py-4 mt-6 bg-white text-[#F58A07] font-semibold transition-all duration-300 hover:bg-orange-500 hover:text-white cursor-pointer shadow-md">
              {t("see-all-services")}
            </button>

          </div>
        </div>
      </section>
      <section className="w-full bg-white">
        <div className="container max-w-7xl mx-auto px-4 py-24 flex flex-col min-[900px]:flex-row gap-12 items-center min-[900px]:items-stretch justify-center min-[900px]:justify-between">
          <div className="min-[900px]:w-1/2 flex flex-col justify-center">
            <h2 className="text-[#1D3444] font-semibold text-3xl min-[500px]:text-4xl min-[900px]:text-5xl mb-6 text-cente min-[900px]: text-left">{t("finsweet-dream")}</h2>
            <p className="text-[#5B5B5B] text-base min-[500px]:text-lg font-medium leading-7.5 mb-10 text-cener min-[900px]: text-left max-w-2xl mx-auto min-[900px]:mx-0">{t("finsweet-dream-desc")}</p>
            <div className="flex items-center gap-6 mt-4">
              <img src={user} alt="Chikulee Neo" className="w-12 h-12 rounded-full object-cover" />
              <div>
                <span className="text-[#063255] font-medium text-2xl mt-4">Chikulee Neo</span>
                <span className="block text-[#F58A07] text-[18px] font-medium ">CEO at Meshwi</span>
              </div>
            </div>
          </div>
          <div className="min-[900px]:w-1/2 flex  relative">
            <img src={kulgan} alt="Play Video" className="relative z-10 rounded-2xl w-full max-w-100 min-[900px]:max-w-120 object-cover" />
            <button className="absolute  left-10 bottom-10 flex items-center gap-4.25 z-20 cursor-pointer hover">
              <div className=" bg-white text-[#F58A07] hover:bg-[#F58A07] hover:text-white duration-300 rounded-full px-4.25 py-3 ">▶</div>
              <h1 className='font-semibold text-[18px] text-white hover:text-[#F58A07] duration-300 '>{t("play-video")}</h1>
            </button>
          </div>
        </div>
      </section>
      <section className="w-full bg-[#DCEAF5]">
        <div className="container max-w-7xl mx-auto px-4 py-24">
          <h2 className="text-[#1D3444] font-semibold text-3xl min-[500px]:text-4xl min-[900px]:text-5xl mb-8 text-center md:text-left">{t("latest-blog-news")}</h2>
          <div className="flex flex-col min-[900px]:flex-row gap-8 min-[900px]:gap-6 items-center min-[900px]:items-stretch justify-center min-[900px]:justify-between">
            {data3.map((item, idx) => (
              <div key={idx} className="flex flex-col w-full min-[500px]:w-100 min-[900px]:w-1/3 bg-white rounded-2xl shadow-none min-[900px]:shadow-md  mx-auto min-[900px]:mx-0">
                <img src={item.img} alt={item.title} className="rounded-t-xl w-full h-50 object-cover" />
                <div className="max-[900px]:p-4 p-0 min-[900px]:p-8">

                  <h3 className="text-[#1D3444] font-semibold text-xl mb-2">{item.title}</h3>
                  <p className="text-[#5B5B5B] text-base font-normal mb-6">{item.desc}</p>
                  <a href="#" className="text-[#F58A07] font-medium text-base flex items-center gap-2 hover:underline w-fit">{item.link} <span className="text-lg">→</span></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </>
  )
}
