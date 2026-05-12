'use client'

import { motion } from 'framer-motion';
import { Rocket, Globe, Banknote, Users } from 'lucide-react'; 
import { useTranslations } from 'next-intl';

interface CardText{
    text : string,
    style?: 'normal' | 'highlight'
}

export function ActionSection() {
    const t = useTranslations('Landing.ActionSection');
    const features : {
    icon: any,
    title: string;
    description: CardText[]
}[] = [
        {
            icon: Users,
            title: t('features.feature_1_title'),
            description: [
                { text: t('features.feature_1_description_part_1') },
                { text: t('features.feature_1_description_part_2'), style: 'highlight' }
            ]
        },
        {
            icon: Banknote,
            title: t('features.feature_2_title'),
            description: [
                { text: t('features.feature_2_description_part_1') },
                { text: t('features.feature_2_description_part_2'), style: 'highlight' },
                { text: t('features.feature_2_description_part_3') }
            ]
        },
        {
            icon: Rocket,
            title: t('features.feature_3_title'),
            description: [
                { text: t('features.feature_3_description_part_1') },
                { text: t('features.feature_3_description_part_2'), style: 'highlight' },
                { text: t('features.feature_3_description_part_3') }
            ]
        },
        {
            icon: Globe,
            title: t('features.feature_4_title'),
            description: [
                { text: t('features.feature_4_description_part_1') },
                { text: t('features.feature_4_description_part_2'), style: 'highlight' },
                { text: t('features.feature_4_description_part_3') }
            ]
        }
    ];

    return (
        <section id="action" className="relative w-full py-20 lg:py-32 bg-[#020617]">
            <div className="max-w-7xl mx-auto px-6">
                
                {/* Encabezado */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-3xl mx-auto space-y-4 mb-16"
                >
                    <p className="text-sm font-bold uppercase tracking-widest text-amber-500">
                        {t('subtitle')}
                    </p>
                    <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                        {t('title')}
                    </h2>
                </motion.div>

                {/* Párrafo descriptivo centrado */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-center max-w-4xl mx-auto mb-12"
                >
                    <p className="text-lg text-slate-300 leading-relaxed">
                        {t('description')}
                    </p>
                </motion.div>

                {/* Grid de Características */}
                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
                    {features.map((feature, index) => (
                        <CoreFeatureCard
                            key={index}
                            icon={feature.icon}
                            title={feature.title}
                            description={feature.description}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

// Componente de Tarjeta individual para el core
function CoreFeatureCard({ icon: Icon, title, description }: { icon: any, title: string, description: CardText[] }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="p-6 border border-white/10 rounded-xl bg-white/5 backdrop-blur-md space-y-3 hover:border-amber-500/30 transition-all duration-300 h-full"
        >
            <div className="p-3 w-fit rounded-full bg-amber-500/15 text-amber-400">
                <Icon size={24} />
            </div>
            <h3 className="text-xl font-semibold text-white">{title}</h3>
            <p className='leading-relaxed text-sm '>
                {description.map((t,i)=>(
                <span key={i} className={`${t.style == 'highlight' ? 'text-amber-400' : 'text-slate-400'}`}>{t.text}</span>
            ))}
            </p>
        </motion.div>
    );
}

