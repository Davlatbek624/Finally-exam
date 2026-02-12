import React from 'react'
import img from '../../assets/macbook.png'
import image from '../../assets/user2.png'
import { useTranslation } from 'react-i18next'
import { useState } from 'react'

export default function Services() {
  const { t } = useTranslation();


  return (
    <>
  <section>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <img src={img} alt="Image" className="w-full h-auto rounded-lg object-cover" />
        <div className="mt-8 text-left max-w-prose mx-auto">
          <div className="flex items-center text-sm text-gray-500 mb-4 justify-center md:justify-start gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center overflow-hidden">
              <img src={image} alt="Profile" className="w-6 h-6 object-cover" />
            </div>
            <span className="font-medium">{t("andrey")}</span>
            <span className="mx-2">•</span>
            <span>{t("services-data")} </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1D3444] leading-tight">{t("services-bir")}</h1>

          <div className="mt-4 space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed">
            <p>{t("p-bir")}</p>
            <p>{t("p-ikki")}</p>
            <p>{t("p-uch")}</p>

          </div>

          <h2 className="text-xl md:text-3xl font-bold text-[#0D1317] mt-8">{t("services-ikki")}</h2>
          <div className="mt-4 space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed">
            <p>{t("p-ikki")}</p>
            <p>{t("p-uch")}</p>

          </div>
        </div>
      </div>
      </section>
    </>
  )
}