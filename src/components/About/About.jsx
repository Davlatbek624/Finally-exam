import React from 'react'
import image5 from "../../assets/Image (5).png"
import image6 from "../../assets/Image (6).png"
import image7 from "../../assets/Image (7).png"
import user from '../../assets/user.png'
import kulgan from '../../assets/kulgan.png'
import nee from '../../assets/nee.png'
import nen from '../../assets/nen.png'
import neni from '../../assets/neni.png'

import odam1 from "../../assets/odam1.png"
import odam2 from "../../assets/odam2.png"
import odam3 from "../../assets/odam3.png"
import odam4 from "../../assets/odam4.png"




import { useTranslation } from 'react-i18next';

export default function About() {
  const { t } = useTranslation();
  const data4 = [
    { numb: "15+", title: t("awards-received"), desc: "Lorem ipsum dolor sit amet, consectetur adipiscin. Curabitur sit amet eros elit et." },
    { numb: "500+", title: t("clients-served"), desc: "Lorem ipsum dolor sit amet, consectetur adipiscin. Curabitur sit amet eros elit et." },
    { numb: "34", title: t("employ"), desc: "Lorem ipsum dolor sit amet, consectetur adipiscin. Curabitur sit amet eros elit et." },
    { numb: "130+", title: t("custom-solution"), desc: "Lorem ipsum dolor sit amet, consectetur adipiscin. Curabitur sit amet eros elit et." }

  ]
  const data3 = [
    { img: image5, title: t("why-digitalize"), desc: t("we-help-desc"), link: t("learn-more") },
    { img: image6, title: t("our-internal-process"), desc: t("we-help-desc"), link: t("learn-more") },
    { img: image7, title: t("helping-next-generation"), desc: t("we-help-desc"), link: t("learn-more") }
  ]
  const data5 = [
    { img: odam1 },
    { img: odam2 },
    { img: odam3 },
    { img: odam4 }
  ]
  return (
    <>

      <section className='w-full bg-white'>
        <div className="container max-w-7xl mx-auto px-4 py-24 flex flex-col min-[900px]:flex-row gap-12 items-center min-[900px]:items-stretch justify-center min-[900px]:justify-between">
          <div className="min-[900px]:w-155 flex flex-col justify-center">
            <h2 className="text-[#1D3444] font-semibold text-4xl leading-16 min-[500px]:text-5xl min-[900px]:text-[60px] mb-6 text-cente text-left">{t("about-main-title")}</h2>
            <p className="text-[#5B5B5B] text-base min-[500px]:text-lg font-medium leading-7.5 mb-8 text-left max-w-120  min-[900px]:mx-0">{t("about-lorem")}</p>
            <button className="rounded-full px-8 py-4.5 text-white bg-[#F58A07] hover:text-[#F58A07] border-none transform duration-300 hover:bg-transparent text-[16px] font-semibold cursor-pointer max-w-50 min-[400px]:w-auto">{t("with-work")}</button>

          </div>
          <div className="min-[900px]:w-2xl flex ">
            <img src={nee} alt="Play Video" className="relative z-10 rounded-2xl max-w-full " />
          </div>
        </div>
      </section>
      <section className='w-full bg-white'>
        <div className="container max-w-7xl mx-auto px-4  flex flex-col min-[900px]:flex-row gap-12 items-center min-[900px]:items-stretch justify-center min-[900px]:justify-between">
          <div className="flex-1 flex flex-col justify-center">
            <div className="flex max-[920px]:flex-col mb-16 gap-10 w-full">
              <h2 className="text-[#1D3444] font-semibold text-3xl min-[500px]:text-3xl min-[900px]:text-4xl mb-4 text-center min-[900px]:text-left">{t("energy-startup")}</h2>
              <p className="text-[#5B5B5B] text-base min-[500px]:text-lg font-medium leading-7.5 mb-10 text-center min-[900px]:text-left max-w-2xl mx-auto min-[900px]:mx-0">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et, mattis purus. Vivamus commodo suscipit tellus et pellentesque.</p>

            </div>
            <div className="flex max-[900px]:flex-col max-[900px]:w-100 max-[900px]:mx-auto gap-8 min-[900px]:gap-16 items-center min-[900px]:items-center justify-center min-[900px]:justify-start">
              {data4.map((item, idx) => (
                <div key={idx} className="flex flex-col items-center min-[500px]:items-start">
                  <span className='text-[#F58A07] font-bold text-2xl min-[500px]:text-3xl mb-2'>{item.numb}</span>
                  <h1 className='text-[#1D3444] font-semibold text-lg mb-1'>{item.title}</h1>
                  <p className="text-[#5B5B5B] text-[16px] leading-7 font-mediumtext-[#5B5B5B] text-base text-center min-[500px]:text-left">{item.desc}</p>
                </div>
              ))}



            </div>
          </div>
        </div>
      </section>
      <section className='w-full bg-white'>
        <div className="container max-w-7xl mx-auto px-4 py-24">
          <h2 className="text-[#1D3444] max-w-xl font-semibold text-3xl min-[900px]:leading-14 min-[500px]:text-4xl min-[900px]:text-5xl mb-4 text-center md:text-left">{t("team-work")}</h2>
          <p className="text-[#5B5B5B]  text-[18px] min-[500px]:text-lg font-medium leading-7.5 mb-12 text-center md:text-left max-w-180 mx-auto md:mx-0">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et, mattis purus. Vivamus commodo suscipit tellus et pellentesque.</p>
          <div className="flex flex-col min-[900px]:flex-row gap-8 min-[900px]:gap-6 items-center min-[900px]:items-stretch justify-center min-[900px]:justify-between">
                {data5.map((item, idx) => (
                <div key={idx} className="flex flex-col items-center min-[500px]:items-start">
                  <img src={item.img} alt="" />
                </div>
              ))}
          </div>
        </div>
      </section>
      <section className="w-full bg-white">
        <div className="container max-w-7xl mx-auto px-4 flex flex-col min-[900px]:flex-row gap-12 items-center min-[900px]:items-stretch justify-center min-[900px]:justify-between">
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
