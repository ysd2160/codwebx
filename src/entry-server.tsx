import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import { faqsData } from './data/faqs'

export function render(): { html: string; faqJsonLd: string } {
  const html = renderToString(<App />)
  const faqJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqsData.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  })
  return { html, faqJsonLd }
}
