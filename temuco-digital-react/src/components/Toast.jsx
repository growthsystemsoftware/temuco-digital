import { useApp } from '../context/AppContext'

export default function Toast() {
  const { toastMsg, toastVisible } = useApp()
  return (
    <div className={`toast bg-primary text-on-primary px-6 py-3 rounded-full shadow-high font-button text-sm z-[9999] whitespace-nowrap ${toastVisible ? 'show' : ''}`}>
      {toastMsg}
    </div>
  )
}
