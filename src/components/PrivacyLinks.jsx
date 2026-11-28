import privacyPolicyPdf from '../assets/documents/PrivacyPolicy.pdf'
import personalDataConsentPdf from '../assets/documents/PersonalDataConsent.pdf'

export default function PrivacyLinks() {
  return (
    <div className="privacy-links">
      <a href={privacyPolicyPdf} target="_blank" rel="noopener noreferrer">
        Политика обработки персональных данных
      </a>
      <a href={personalDataConsentPdf} target="_blank" rel="noopener noreferrer">
        Согласие на обработку данных
      </a>
    </div>
  )
}
