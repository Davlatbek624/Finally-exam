import React from 'react';
import { useTranslation } from 'react-i18next';

const Privacy = () => {
  const { t } = useTranslation();
  return (
    <div className="w-full bg-white py-20">
      <div className="max-w-3xl mx-auto px-6">

        <div className="mb-12">
          <h1 className="text-[#1D3444] text-5xl md:text-6xl font-bold mb-4">
            {t("privacy")}
          </h1>
          <p className="text-[#5B5B5B] text-lg opacity-70">
            {t("lost-mod")}
          </p>
        </div>

        <div className="mb-10">
          <p className="text-[#5B5B5B] text-lg leading-relaxed mb-6">
            {t("p-bir")}
          </p>
          <p className="text-[#5B5B5B] text-lg leading-relaxed">
            {t("p-ikki")}
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-[#1D3444] text-3xl font-bold mb-6">
            {t("f-t")}
          </h2>
          <p className="text-[#5B5B5B] text-lg leading-relaxed mb-6">
            {t("p-bir")}
          </p>
          <p className="text-[#5B5B5B] text-lg leading-relaxed">
            {t("p-ikki")}
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-[#1D3444] text-3xl font-bold mb-6">
            {t("ff-t")}
          </h2>
          <p className="text-[#5B5B5B] text-lg leading-relaxed">
            {t("p-uch")}
          </p>
        </div>

      </div>
    </div>
  );
};

export default Privacy;