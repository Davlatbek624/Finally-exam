import React from 'react'
import { useTranslation } from 'react-i18next';
// Rasmlaringizni import qiling
import image5 from "../../assets/Image (5).png"
import image6 from "../../assets/Image (6).png"
import image7 from "../../assets/Image (7).png"

export default function Home() {
  const { t } = useTranslation();

  // Data Mapping uchun JSON massiv
  const blogData = [
    { img: image5, title: t("blog-title-1"), desc: t("blog-desc"), link: t("learn-more") },
    { img: image6, title: t("blog-title-2"), desc: t("blog-desc"), link: t("learn-more") },
    { img: image7, title: t("blog-title-3"), desc: t("blog-desc"), link: t("learn-more") },
    { img: image7, title: t("blog-title-1"), desc: t("blog-desc"), link: t("learn-more") },
    { img: image5, title: t("blog-title-2"), desc: t("blog-desc"), link: t("learn-more") },
    { img: image6, title: t("blog-title-3"), desc: t("blog-desc"), link: t("learn-more") },
  ];

  return (
    <>
      {/* Avvalgi sectionlaringiz shu yerda... */}

      <section className="w-full bg-white py-24">
        <div className="max-w-7xl mx-auto px-4">

          {/* Sarlavha */}
          <h2 className="text-[#1D3444] font-bold text-4xl mb-12 text-center md:text-left">
            {t("all-posts")}
          </h2>

          {/* Blog Kartalari - Flexbox bilan */}
          <div className="flex flex-wrap gap-8 justify-center md:justify-between">
            {blogData.map((item, idx) => (
              <div
                key={idx}
                className="w-full min-[600px]:w-[48%] min-[1024px]:w-[31%] bg-[#F4F9FF] rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                {/* Rasm qismi */}
                <div className="w-full h-60">
                  <img
                    src={item.img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Matn qismi */}
                <div className="p-8">
                  <h3 className="text-[#1D3444] font-bold text-xl mb-4 h-14 overflow-hidden">
                    {item.title}
                  </h3>
                  <p className="text-[#5B5B5B] text-base mb-6 opacity-80">
                    {item.desc}
                  </p>
                  <a
                    href="#"
                    className="text-[#F58A07] font-semibold flex items-center gap-2 hover:gap-4 transition-all"
                  >
                    {item.link} <span className="text-xl">→</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  )
}