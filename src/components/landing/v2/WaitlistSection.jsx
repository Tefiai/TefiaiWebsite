import React, { useState } from 'react';
import { Lock, Check } from 'lucide-react';
import { createWaitlistSignup, buildSignupPayload } from '@/lib/signupUtils';
import { useLang } from '@/lib/LanguageContext';

const isValidEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

const copy = {
  en: {
    eyebrow: 'Join the Waitlist', title: 'Be the first to meet your AI image consultant.',
    sub: 'Tefi launches soon. Reserve early access — and tell us what you need most.',
    name: 'Full name', email: 'Email address',
    heardLabel: 'How did you hear about us?', heardOpts: ['Instagram', 'TikTok', 'Friend / Referral', 'Google Search', 'Newsletter / Email', 'Other'],
    struggleLabel: 'Your biggest closet struggle', struggleOpts: ['I have nothing to wear', 'Too much clutter', "I don't know what suits me", 'My colors never match', 'I keep making shopping mistakes', 'Packing for travel', 'Other'],
    choose: 'Select an option', cta: 'Join the Waitlist', sending: 'Joining…',
    errName: 'Enter your name', errEmail: 'Enter a valid email', errSubmit: 'Something went wrong. Please try again.',
    privacy: 'Your data is private and secure.',
    doneTitle: "You're on the list.", doneSub: "We'll email you the moment early access opens.",
  },
  es: {
    eyebrow: 'Únete a la Lista', title: 'Sé la primera en conocer a tu consultor de imagen IA.',
    sub: 'Tefi se lanza pronto. Reserva acceso anticipado — y cuéntanos qué necesitas más.',
    name: 'Nombre completo', email: 'Correo electrónico',
    heardLabel: '¿Cómo te enteraste de nosotros?', heardOpts: ['Instagram', 'TikTok', 'Amigo / Referido', 'Búsqueda en Google', 'Newsletter / Email', 'Otro'],
    struggleLabel: 'Tu mayor problema con el clóset', struggleOpts: ['No tengo qué ponerme', 'Demasiado desorden', 'No sé qué me favorece', 'Mis colores nunca combinan', 'Cometo errores al comprar', 'Empacar para viajar', 'Otro'],
    choose: 'Selecciona una opción', cta: 'Unirme a la Lista', sending: 'Uniéndome…',
    errName: 'Ingresa tu nombre', errEmail: 'Ingresa un correo válido', errSubmit: 'Algo salió mal. Inténtalo de nuevo.',
    privacy: 'Tus datos son privados y seguros.',
    doneTitle: 'Ya estás en la lista.', doneSub: 'Te avisaremos por correo en cuanto abra el acceso anticipado.',
  },
  pt: {
    eyebrow: 'Entre na Lista', title: 'Seja a primeira a conhecer seu consultor de imagem IA.',
    sub: 'A Tefi lança em breve. Reserve acesso antecipado — e conte o que você mais precisa.',
    name: 'Nome completo', email: 'Endereço de e-mail',
    heardLabel: 'Como você nos conheceu?', heardOpts: ['Instagram', 'TikTok', 'Amigo / Indicação', 'Busca no Google', 'Newsletter / E-mail', 'Outro'],
    struggleLabel: 'Sua maior dificuldade com o closet', struggleOpts: ['Não tenho o que vestir', 'Muita bagunça', 'Não sei o que combina comigo', 'Minhas cores nunca combinam', 'Erro nas compras', 'Fazer mala para viagem', 'Outro'],
    choose: 'Selecione uma opção', cta: 'Entrar na Lista', sending: 'Entrando…',
    errName: 'Digite seu nome', errEmail: 'Digite um e-mail válido', errSubmit: 'Algo deu errado. Tente novamente.',
    privacy: 'Seus dados são privados e seguros.',
    doneTitle: 'Você está na lista.', doneSub: 'Vamos te avisar por e-mail assim que o acesso antecipado abrir.',
  },
};

export default function WaitlistSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;
  // Field names match the Base44 WaitlistSignup schema exactly (referral_source, wardrobe_challenge)
  // — anything not in the schema is silently dropped on create.
  const [form, setForm] = useState({ full_name: '', email: '', referral_source: '', wardrobe_challenge: '' });
  const [err, setErr] = useState({});
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async () => {
    const e = {};
    if (!form.full_name.trim()) e.full_name = t.errName;
    if (!isValidEmail(form.email)) e.email = t.errEmail;
    setErr(e);
    if (Object.keys(e).length) return;
    setLoading(true);
    try {
      await createWaitlistSignup(buildSignupPayload(form, lang, 'home_waitlist'));
      setJoined(true);
    } catch {
      setErr({ submit: t.errSubmit });
    } finally {
      setLoading(false);
    }
  };

  const fieldCls = (bad) => `w-full rounded-[2px] bg-transparent border px-4 py-3.5 text-[14px] text-[#FFFFFF] placeholder:text-[#FFFFFF]/35 focus:outline-none transition-colors ${bad ? 'border-red-400/60' : 'border-[#FFFFFF]/20 focus:border-[#FFFFFF]/60'}`;

  return (
    <section id="waitlist" className="relative bg-[#0E0E0E] py-24 sm:py-32 px-6 sm:px-10 overflow-hidden">
      <div className="relative max-w-[620px] mx-auto text-center">
        <span className="text-[10.5px] tracking-[0.32em] uppercase text-[#B5AC9F]">{t.eyebrow}</span>
        <h2 className="font-serif text-[2.1rem] sm:text-[3rem] leading-[1.08] text-[#FFFFFF] mt-5 text-balance">{t.title}</h2>
        <p className="text-[#FFFFFF]/60 text-[15px] leading-[1.7] mt-5">{t.sub}</p>

        {!joined ? (
          <div className="mt-10 text-left">
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <input value={form.full_name} onChange={set('full_name')} placeholder={t.name} className={fieldCls(err.full_name)} />
                {err.full_name && <p className="text-red-400 text-[11px] mt-1">{err.full_name}</p>}
              </div>
              <div>
                <input value={form.email} onChange={set('email')} placeholder={t.email} className={fieldCls(err.email)} />
                {err.email && <p className="text-red-400 text-[11px] mt-1">{err.email}</p>}
              </div>
            </div>

            <label className="block text-[10px] tracking-[0.22em] uppercase text-[#FFFFFF]/45 mt-6 mb-2">{t.heardLabel}</label>
            <select value={form.referral_source} onChange={set('referral_source')} className={`${fieldCls(false)} appearance-none`}>
              <option value="" className="text-[#0E0E0E]">{t.choose}</option>
              {t.heardOpts.map((o) => <option key={o} value={o} className="text-[#0E0E0E]">{o}</option>)}
            </select>

            <label className="block text-[10px] tracking-[0.22em] uppercase text-[#FFFFFF]/45 mt-6 mb-2">{t.struggleLabel}</label>
            <select value={form.wardrobe_challenge} onChange={set('wardrobe_challenge')} className={`${fieldCls(false)} appearance-none`}>
              <option value="" className="text-[#0E0E0E]">{t.choose}</option>
              {t.struggleOpts.map((o) => <option key={o} value={o} className="text-[#0E0E0E]">{o}</option>)}
            </select>

            <button onClick={submit} disabled={loading}
              className="mt-8 w-full rounded-[2px] bg-[#FFFFFF] text-[#0E0E0E] text-[11px] tracking-[0.22em] uppercase font-medium py-[18px] hover:bg-white transition-colors duration-300 disabled:opacity-50">
              {loading ? t.sending : t.cta}
            </button>
            {err.submit && <p className="text-red-400 text-[12px] mt-3 text-center">{err.submit}</p>}
            <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#FFFFFF]/40 mt-4"><Lock size={11} strokeWidth={1.5} /> {t.privacy}</p>
          </div>
        ) : (
          <div className="mt-10 flex items-center justify-center gap-4 rounded-[2px] border border-[#FFFFFF]/15 py-8 px-6">
            <span className="flex items-center justify-center w-11 h-11 rounded-full border border-[#FFFFFF]/30 text-[#FFFFFF] flex-shrink-0"><Check size={20} strokeWidth={1.5} /></span>
            <div className="text-left">
              <p className="font-serif text-[1.5rem] text-[#FFFFFF]">{t.doneTitle}</p>
              <p className="text-[13.5px] text-[#FFFFFF]/60">{t.doneSub}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
