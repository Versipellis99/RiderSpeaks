import { useEffect, useState } from 'react'
import PrivacyLinks from './PrivacyLinks.jsx'

const METRIKA_ID = 114254741
const STORAGE_KEY = 'cookie-consent'

// Яндекс Метрика подключается только после согласия посетителя
function loadMetrika() {
  if (window.ym) return
  /* eslint-disable */
  ;(function (m, e, t, r, i, k, a) {
    m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments) }
    m[i].l = 1 * new Date()
    k = e.createElement(t)
    a = e.getElementsByTagName(t)[0]
    k.async = 1
    k.src = r
    a.parentNode.insertBefore(k, a)
  })(window, document, 'script', `https://mc.yandex.ru/metrika/tag.js?id=${METRIKA_ID}`, 'ym')
  /* eslint-enable */
  window.ym(METRIKA_ID, 'init', {
    ssr: true,
    webvisor: true,
    clickmap: true,
    ecommerce: 'dataLayer',
    referrer: document.referrer,
    url: location.href,
    accurateTrackBounce: true,
    trackLinks: true,
  })
}

function readChoice() {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function saveChoice(value) {
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // без хранилища выбор просто не запомнится
  }
}

// Небольшое уведомление внизу экрана: принять или отказаться от Метрики
export default function CookieNotice() {
  const [choice, setChoice] = useState(readChoice)

  useEffect(() => {
    if (choice === 'yes') loadMetrika()
  }, [choice])

  if (choice) return null

  const answer = (value) => {
    saveChoice(value)
    setChoice(value)
  }

  return (
    <div className="cookie" role="region" aria-label="Уведомление о cookie">
      <p className="cookie__text">
        Сайт использует cookie и Яндекс Метрику, чтобы понимать, как им пользуются. Данные
        обезличены.
      </p>
      <PrivacyLinks />
      <div className="cookie__actions">
        <button type="button" className="cookie__btn cookie__btn--main" onClick={() => answer('yes')}>
          Принять
        </button>
        <button type="button" className="cookie__btn" onClick={() => answer('no')}>
          Отказаться
        </button>
      </div>
    </div>
  )
}
