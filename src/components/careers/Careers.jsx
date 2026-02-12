import React from "react";
import { useTranslation } from "react-i18next";

export default function Privacy() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-white px-4 py-10 md:px-16">

      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">
          {t("cre-title")}
        </h1>

        <div className="mt-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-gray-500">
            {t("cre-job-description-text")}
          </p>
          <p className="text-sm font-semibold text-gray-800">
            {t("cre-salary-title")}: <span className="text-orange-500">{t("cre-salary-value")}</span>
          </p>
        </div>
      </div>

      <div className="rounded-xl bg-blue-50 p-6 mb-16">
        <div className="flex flex-col gap-6 md:flex-row">

          <div className="flex flex-col  gap-6 text-sm font-medium">
            <span className="text-orange-500 cursor-pointer">{t("cre-tab-details")} </span>
            <span className="text-gray-600 cursor-pointer">{t("cre-tab-requirements")}</span>
            <span className="text-gray-600 cursor-pointer">{t("cre-tab-responsibilities")} </span>
          </div>

          <div className="text-sm text-gray-600 leading-relaxed">
            <p>
              Design & create highly engaging industry-related content in both photo, gif & video format.
              Publish posts on various social media channels.
              Promote content on social networks and monitor engagement.
            </p>
            <br />
            <p>
              Engage in opportunities to develop original content and concepts for web and mobile.
              Create motion graphics and animations using 2D and 3D applications.
            </p>
            <br />
            <p>
              Manage day-to-day handling of all social media channels including LinkedIn, Facebook, Twitter,
              Pinterest, Instagram, TikTok and YouTube.
            </p>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-6">{t("cre-apply-title")} </h2>

      <form className="flex flex-col gap-4 max-w-7xl">
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder={t("cre-form-first-name")}
            className="w-full rounded-full bg-gray-100 px-4 py-3 text-sm outline-none"
          />
          <input
            type="text"
            placeholder={t("cre-form-last-name")}
            className="w-full rounded-full bg-gray-100 px-4 py-3 text-sm outline-none"
          />
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="email"
            placeholder={t("cre-form-email")}
            className="w-full rounded-full bg-gray-100 px-4 py-3 text-sm outline-none"
          />
          <input
            type="text"
            placeholder={t("cre-form-phone")}
            className="w-full rounded-full bg-gray-100 px-4 py-3 text-sm outline-none"
          />
        </div>

        <textarea
          placeholder={t("cre-form-message")}
          className="rounded-xl bg-gray-100 px-4 py-3 text-sm outline-none h-32 resize-none"
        />

        <button
          type="submit"
          className="bg-[#F58A07] text-white cursor-pointer font-bold px-12 py-4 rounded-full w-60"
        >
          {t('submit-btn')}
        </button>
      </form>
    </div>
  );
}
