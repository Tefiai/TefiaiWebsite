import React from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import TefiLogoV2 from '@/components/brand/TefiLogoV2';
import { Container, Eyebrow, Pill } from '@/components/landing/v4/kit';
import { useLang } from '@/lib/LanguageContext';
import { useCopy, signupHref } from '@/lib/siteCopy';

// Tefi has no web sign-in yet: members use the app. This page says so plainly.
export default function Login() {
  const { lang } = useLang();
  const t = useCopy(lang).login;
  return (
    <MarketingLayout>
      <section aria-labelledby="login-title" className="bg-[#F8F3EA] pt-32 lg:pt-40 pb-20 lg:pb-28">
        <Container>
          <div className="max-w-[520px] mx-auto bg-white border border-[#E3E3E3] rounded-[28px] px-7 py-10 sm:px-12 sm:py-12 text-center">
            <TefiLogoV2 variant="mark" title="" className="w-16 h-auto mx-auto text-black" />
            <Eyebrow light className="mt-7">{t.eyebrow}</Eyebrow>
            <h1 id="login-title" className="font-serif mt-4 text-[36px] leading-[1.1] text-black">{t.title}</h1>
            <p className="mt-4 text-[15px] leading-[1.6] text-[#5C5C5C]">{t.sub}</p>
            <p className="mt-3 text-[13px] leading-[1.5] text-[#707070]">{t.stores}</p>
            <div className="mt-9 pt-7 border-t border-[#EEEEEE]">
              <p className="text-[14px] text-black">{t.notYet}</p>
              <Pill href={signupHref('login-page')} className="mt-4 w-full sm:w-auto sm:min-w-[200px]">{t.signup}</Pill>
              <p className="mt-5"><Pill href="/" variant="secondary" size="sm">{t.back}</Pill></p>
            </div>
          </div>
        </Container>
      </section>
    </MarketingLayout>
  );
}
