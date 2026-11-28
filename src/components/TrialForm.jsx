import { useEffect, useRef } from 'react'

const TRIAL_FORM = 'https://forms.yandex.ru/cloud/6b0ae50faeb3525b1571fdf4?iframe=1'

export default function TrialForm({ open, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    if (open) dialogRef.current.showModal()
  }, [open])

  return (
    <dialog className="trial-form" ref={dialogRef} aria-labelledby="trial-form-title" onClose={onClose}>
      <div className="trial-form__header">
        <h2 id="trial-form-title">Запись на пробный урок</h2>
        <button type="button" className="trial-form__close" aria-label="Закрыть анкету" onClick={() => dialogRef.current.close()}>
          <span aria-hidden="true">×</span>
        </button>
      </div>
      {open && (
        <>
          <script async src="https://forms.yandex.ru/_static/embed.js" />
          <iframe
            className="trial-form__iframe"
            src={TRIAL_FORM}
            name="ya-form-6b0ae50faeb3525b1571fdf4"
            title="Запись на пробный урок"
            width="650"
            height="650"
          />
        </>
      )}
    </dialog>
  )
}
