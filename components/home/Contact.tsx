import { getTranslations } from 'next-intl/server'
import { SectionHeader } from '@/components/SectionHeader/SectionHeader'
import { contact } from '@/lib/site'
import styles from './Contact.module.css'

const channels = ['email', 'linkedin', 'github', 'whatsapp', 'phone'] as const

/** Sheet 08: what Avi is looking for, and five ways to reach him (target of Contact). */
export async function Contact({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'home.contact' })

  return (
    <section className={styles.section} id="contact" aria-labelledby="contact-title">
      <SectionHeader id="contact-title" sheet={t('sheet')} title={t('title')} />
      <div className={styles.grid}>
        <div className={styles.text}>
          <p>{t('looking')}</p>
          <p>{t('reach')}</p>
        </div>
        {/* Each link sits beside its visible label in the same item, which gives it its
            purpose in context (WCAG 2.4.4). The label also starts the link's name, so a
            Tab user hears "WhatsApp +972…" and "Phone +972…", not the same number twice;
            the visible text stays in the name (2.5.3). Same tab: no target="_blank". */}
        <ul className={styles.list}>
          {channels.map((key) => (
            <li key={key}>
              <span className={styles.key} id={`contact-${key}-label`}>
                {t(`${key}.label`)}
              </span>
              <a
                href={contact[key]}
                id={`contact-${key}`}
                aria-labelledby={`contact-${key}-label contact-${key}`}
              >
                {t(`${key}.text`)}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
