import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';
import { ScanLine, Sparkles, ShoppingBag } from 'lucide-react';

const features = {
  en: [
    { Icon: ScanLine, title: 'Wardrobe Scan', line: 'Photograph everything. AI catalogs it all.' },
    { Icon: Sparkles, title: 'Daily Outfit', line: 'Weather, calendar, mood — decided for you.' },
    { Icon: ShoppingBag, title: 'Smart Shopping', line: 'Only what actually fills your gaps.' },
  ],
  es: [
    { Icon: ScanLine, title: 'Escaneo de Clóset', line: 'Fotografía todo. La IA lo cataloga.' },
    { Icon: Sparkles, title: 'Outfit Diario', line: 'Clima, agenda, ánimo — decidido por ti.' },
    { Icon: ShoppingBag, title: 'Compras Inteligentes', line: 'Solo lo que realmente necesitas.' },
  ],
  pt: [
    { Icon: ScanLine, title: 'Escaneamento', line: 'Fotografe tudo. A IA cataloga.' },
    { Icon: Sparkles, title: 'Look Diário', line: 'Clima, agenda, humor — decidido para você.' },
    { Icon: ShoppingBag, title: 'Compras Inteligentes', line: 'Apenas o que preenche suas lacunas.' },
  ],
};

const labels = { en: 'How It Works', es: 'Cómo Funciona', pt: 'Como Funciona' };

export default function FeaturesSection() {
  const { lang } = useLang();
  const items = features[lang] ?? features.en;

  return (
    <section className="bg-[#FAF8F5] py-20 sm:py-32">
      <div className="max-w-5xl mx-auto px-6 sm:px-12">
        <motion.p
          className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882] mb-14"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          {labels[lang] ?? labels.en}
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#E8E0D4]">
          {items.map(({ Icon, title, line }, i) => (
            <motion.div
              key={i}
              className="bg-[#FAF8F5] p-10 sm:p-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
            >
              <Icon className="w-5 h-5 text-[#C4A882] mb-6" strokeWidth={1.5} />
              <p className="text-[#1C1A17] text-sm font-medium mb-2">{title}</p>
              <p className="text-[#8B6F5E] text-xs leading-relaxed">{line}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}