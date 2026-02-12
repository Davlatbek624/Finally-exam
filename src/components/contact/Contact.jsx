import React, { useState } from 'react';
import { useTranslation } from "react-i18next";
import map from '../../assets/map.png';

export default function Boglanish() {
    const { t } = useTranslation();
    const initialState = { firstName: "", lastName: "", email: "", message: "" };
    const [formData, setFormData] = useState(initialState);

    const botToken = "8575106164:AAHQ9znxD82SaXnTGA_9AvIzyF3eaaBSZDQ";
    const chatId = "5479060886";

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const messageText = `Ism: ${formData.firstName}\nFamiliya: ${formData.lastName}\nEmail: ${formData.email}\nXabar: ${formData.message}`;

        try {
            await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ chat_id: chatId, text: messageText }),
            });
            setFormData(initialState);
        } catch (error) {
            console.log("Xato");
        }
    };

    return (
        <section className="w-full py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6 flex flex-col min-[900px]:flex-row gap-16">
                
                <div className="w-full min-[900px]:w-1/2">
                    <h2 className="text-4xl md:text-5xl font-bold text-[#232536] mb-4">
                        {t('contact-title')}
                    </h2>
                    <p className="text-[#232536] opacity-60 mb-10">
                        {t('contact-desc')}
                    </p>

                    <form onSubmit={handleSubmit}>
                        <input
                            name="firstName"
                            type="text"
                            placeholder={t('first-name')}
                            className="w-full bg-[#F8F9FB] border-none px-8 py-5 rounded-2xl outline-none text-[#232536] mb-4"
                            value={formData.firstName}
                            onChange={handleChange}
                            required
                        />
                        <input
                            name="lastName"
                            type="text"
                            placeholder={t('last-name')}
                            className="w-full bg-[#F8F9FB] border-none px-8 py-5 rounded-2xl outline-none text-[#232536] mb-4"
                            value={formData.lastName}
                            onChange={handleChange}
                        />
                        <input
                            name="email"
                            type="email"
                            placeholder={t('email-addr')}
                            className="w-full bg-[#F8F9FB] border-none px-8 py-5 rounded-2xl outline-none text-[#232536] mb-4"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                        <textarea
                            name="message"
                            placeholder={t('type-msg')}
                            className="w-full bg-[#F8F9FB] border-none px-8 py-5 rounded-2xl outline-none h-40 text-[#232536] mb-8"
                            value={formData.message}
                            onChange={handleChange}
                            required
                        />
                        <button
                            type="submit"
                            className="bg-[#F58A07] cursor-pointer text-white font-bold px-12 py-4 rounded-full w-60"
                        >
                            {t('submit-btn')}
                        </button>
                    </form>
                </div>

                <div className="w-full min-[900px]:w-1/2">
                    <div className="flex flex-col md:flex-row gap-12 mb-30">
                        <div>
                            <h4 className="text-[#0D1317] font-medium text-2xl mb-4">{t('location')}</h4>
                            <p className="text-[#5B5B5B] text-[18px] font-medium">
                                DLF Cybercity, Bhubaneswar, India
                            </p>
                        </div>
                        <div>
                            <h4 className="text-[#0D1317] font-medium text-2xl mb-4">{t('contact')}</h4>
                            <p className="text-[#5B5B5B] text-[18px] font-medium">020 7993 2905</p>
                        </div>
                    </div>
                    
                    <div className="rounded-8 overflow-hidden">
                         <img src={map} alt="Map" className="w-full h-auto" />
                    </div>
                </div>

            </div>
        </section>
    );
}