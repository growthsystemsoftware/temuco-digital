import { useState, useRef, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { getAIResponse } from '../data/aiResponses'

export default function Chat() {
  const [messages, setMessages] = useState([])
  const [isTyping, setIsTyping] = useState(false)
  const [input, setInput] = useState('')
  const scrollRef = useRef(null)
  const { showToast } = useApp()

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior:'smooth' })
  }, [messages, isTyping])

  function sendMessage(text) {
    const msg = text || input.trim()
    if (!msg) return
    setMessages(prev => [...prev, { text: msg, type:'user' }])
    setInput('')
    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)
      setMessages(prev => [...prev, { text: getAIResponse(msg), type:'ai' }])
    }, 1200 + Math.random() * 1500)
  }

  function clearChat() {
    setMessages([])
    setInput('')
    showToast('Nueva conversacion iniciada')
  }

  function startVoice() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition
      const rec = new SR()
      rec.lang = 'es-CL'
      rec.interimResults = false
      rec.onresult = e => { setInput(e.results[0][0].transcript); sendMessage(e.results[0][0].transcript) }
      rec.onerror = () => showToast('Error con el microfono')
      rec.start()
      showToast('Escuchando...')
    } else { showToast('Reconocimiento de voz no soportado') }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() }
  }

  const hasMessages = messages.length > 0

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Minimal header */}
      <header className="flex-shrink-0 px-6 py-4 flex items-center justify-between bg-white">
        <div className="flex items-center gap-2">
          <span className="font-display text-body-md font-bold text-on-surface">Temucosas AI</span>
        </div>
        <button onClick={clearChat} className="px-4 py-2 text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-gray-100 rounded-full transition-all">
          + Nuevo chat
        </button>
      </header>

      {/* Chat area */}
      <div className="flex-1 overflow-y-auto scrollbar-hide" ref={scrollRef}>
        <div className="max-w-[768px] mx-auto px-4">

          {!hasMessages ? (
            /* Welcome state */
            <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8">
              <h1 className="font-display text-[56px] md:text-[64px] text-center leading-[1.1] tracking-tight font-black bg-gradient-to-r from-primary via-secondary to-[#25D366] bg-clip-text text-transparent">Hola, que necesitas hoy?</h1>
              <p className="font-body-lg text-on-surface-variant text-center -mt-4 max-w-lg">Comer, dentista, gimnasio, quiropractico, o lo que sea. Te ayudo a encontrarlo en Temuco.</p>

              <div className="w-full max-w-2xl">
                <div className="flex items-center gap-2 px-5 py-3 bg-white border border-gray-200 rounded-full shadow-sm focus-within:border-secondary/40 focus-within:ring-2 focus-within:ring-secondary/10 transition-all">
                  <input
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="flex-1 bg-transparent border-none outline-none focus:outline-none focus:ring-0 text-on-surface placeholder-gray-400 font-body-md py-1"
                    placeholder="Preguntame lo que necesites sobre Temuco..."
                    type="text"
                  />
                  <button onClick={startVoice} className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-full text-gray-400 hover:text-secondary hover:bg-secondary/10 transition-all">
                    <span className="material-symbols-outlined text-[22px]">mic</span>
                  </button>
                  <button onClick={() => sendMessage()} className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-full bg-secondary text-white hover:bg-primary transition-all active:scale-90">
                    <span className="material-symbols-outlined text-[20px]" style={{fontVariationSettings:"'FILL' 1"}}>send</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Messages view */
            <div className="py-6 flex flex-col gap-1">
              {messages.map((m, i) => (
                <div key={i} className={`flex py-4 ${m.type === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
                  {m.type === 'ai' ? (
                    <div className="flex items-start gap-4 max-w-[85%] md:max-w-[75%]">
                      <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="material-symbols-outlined text-white text-[16px]">smart_toy</span>
                      </div>
                      <div className="text-body-md text-on-surface leading-relaxed" dangerouslySetInnerHTML={{__html: m.text}}></div>
                    </div>
                  ) : (
                    <div className="max-w-[85%] md:max-w-[70%]">
                      <div className="bg-gray-100 text-on-surface rounded-2xl px-5 py-3">
                        <p className="font-body-md leading-relaxed">{m.text}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
              {isTyping && (
                <div className="flex items-start gap-4 py-4 max-w-[85%]">
                  <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-white text-[16px]">smart_toy</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-gray-100 rounded-2xl px-5 py-3">
                    <span className="typing-dot bg-gray-400"></span><span className="typing-dot bg-gray-400"></span><span className="typing-dot bg-gray-400"></span>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      </div>

      {/* Input bar at bottom - only when has messages */}
      {hasMessages && (
        <div className="flex-shrink-0 bg-white px-4 pb-4 pt-2">
          <div className="max-w-[768px] mx-auto">
            <div className="flex items-center gap-2 px-5 py-3 bg-white border border-gray-200 rounded-full shadow-sm focus-within:border-secondary/40 focus-within:ring-2 focus-within:ring-secondary/10 transition-all">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent border-none outline-none focus:outline-none focus:ring-0 text-on-surface placeholder-gray-400 font-body-md py-1"
                placeholder="Preguntame lo que necesites sobre Temuco..."
                type="text"
              />
              <button onClick={startVoice} className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-full text-gray-400 hover:text-secondary hover:bg-secondary/10 transition-all">
                <span className="material-symbols-outlined text-[22px]">mic</span>
              </button>
              <button onClick={() => sendMessage()} className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-full bg-secondary text-white hover:bg-primary transition-all active:scale-90">
                <span className="material-symbols-outlined text-[20px]" style={{fontVariationSettings:"'FILL' 1"}}>send</span></button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
