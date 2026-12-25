import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MessageCircle, RotateCcw, SendHorizontal, Trash2, X } from 'lucide-react'
import { useChat } from './useChat'
import LeadCard from './LeadCard'

const chips = ['I need more customers', 'I need a website', 'I want AI automation', 'Tell me about ImpactX']
const time = (ts: number) => new Date(ts).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [teaser, setTeaser] = useState(false)
  const auto = useRef(false)
  const { pathname } = useLocation()
  const [text, setText] = useState('')
  const { messages, streaming, lead, leadState, leadError, send, retry, clear, confirmLead, dismissLead } = useChat()
  const log = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLTextAreaElement>(null)
  const launcher = useRef<HTMLButtonElement>(null)
  const started = messages.some((m) => m.role === 'user')
  const last = messages[messages.length - 1]
  const typing = streaming && last?.role === 'assistant' && !last.content

  useLayoutEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }) }, [messages, lead, leadState, open])
  useEffect(() => { if (open && !auto.current) input.current?.focus(); auto.current = false }, [open])
  // Greet visitors as soon as the home page has loaded: open the chat on desktop, show a small greeting on phones. Once per session.
  useEffect(() => {
    if (pathname !== '/') return
    let seen = false
    try { seen = sessionStorage.getItem('impactx-chat-greeted') === '1' } catch { /* ignore */ }
    if (seen) return
    const t = setTimeout(() => {
      try { sessionStorage.setItem('impactx-chat-greeted', '1') } catch { /* ignore */ }
      if (window.matchMedia('(min-width: 1024px)').matches) { auto.current = true; setOpen(true) } else setTeaser(true)
    }, 1500)
    return () => clearTimeout(t)
  }, [pathname])
  useEffect(() => { if (!teaser) return; const t = setTimeout(() => setTeaser(false), 14000); return () => clearTimeout(t) }, [teaser])
  useEffect(() => {
    if (!open) return
    const esc = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); launcher.current?.focus() } }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])
  useEffect(() => { // auto-grow textarea
    const el = input.current
    if (el) { el.style.height = 'auto'; el.style.height = `${Math.min(el.scrollHeight, 120)}px` }
  }, [text])

  const submit = () => { if (!text.trim() || streaming) return; send(text); setText('') }
  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); submit() } }
  const edit = () => { dismissLead(); setText('I want to change: '); input.current?.focus() }

  return (
    <>
      {teaser && !open && (
        <div className="fixed bottom-[88px] right-4 z-[60] flex max-w-[260px] items-start gap-2 rounded-2xl rounded-br-md border border-line bg-surface p-3.5 pr-2 text-sm shadow-[0_16px_40px_rgba(0,0,0,.6)]">
          <button type="button" onClick={() => { setTeaser(false); setOpen(true) }} className="text-left">Hi! Want more customers, a better website or less manual work? Ask me.</button>
          <button type="button" onClick={() => setTeaser(false)} aria-label="Dismiss" className="grid size-8 shrink-0 place-items-center rounded-full text-muted hover:text-paper"><X aria-hidden className="size-4" /></button>
        </div>
      )}
      <button ref={launcher} type="button" onClick={() => { setTeaser(false); setOpen(!open) }} aria-expanded={open} aria-controls="impactx-chat" aria-label={open ? 'Close chat' : 'Chat with ImpactX'}
        className="fixed bottom-5 right-5 z-[60] grid size-[60px] place-items-center rounded-full bg-red text-paper shadow-[0_12px_30px_rgba(237,16,27,.35)] transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:transition-none max-sm:bottom-4 max-sm:right-4">
        {open ? <X aria-hidden className="size-6" /> : <MessageCircle aria-hidden className="size-6" />}
      </button>

      {open && (
        <div id="impactx-chat" role="dialog" aria-label="ImpactX Marketing assistant"
          className="fixed z-[60] flex flex-col overflow-hidden border border-line bg-ink shadow-[0_30px_80px_rgba(0,0,0,.7)] max-sm:inset-x-0 max-sm:bottom-0 max-sm:h-[min(88dvh,720px)] max-sm:rounded-t-3xl sm:bottom-[92px] sm:right-5 sm:h-[min(640px,calc(100dvh-120px))] sm:w-[400px] sm:rounded-3xl">
          <header className="flex items-center gap-3 border-b border-line px-4 py-3.5">
            <span aria-hidden className="grid size-10 place-items-center rounded-full bg-red text-sm font-extrabold">IX</span>
            <div className="min-w-0 flex-1">
              <h2 className="text-[15px] font-bold leading-tight">ImpactX Assistant</h2>
              <p className="text-xs text-muted">Ask about ads, websites or automation</p>
            </div>
            <button type="button" onClick={clear} aria-label="Clear conversation" title="Clear conversation" className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-paper"><Trash2 aria-hidden className="size-[18px]" /></button>
            <button type="button" onClick={() => { setOpen(false); launcher.current?.focus() }} aria-label="Minimize chat" className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-paper"><X aria-hidden className="size-5" /></button>
          </header>

          <div ref={log} role="log" aria-live="polite" aria-relevant="additions text" className="flex-1 space-y-4 overflow-y-auto overscroll-contain py-4 [scrollbar-width:thin]">
            {messages.map((m) => (
              <div key={m.id} className={`flex flex-col px-4 ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                {(m.content || !typing) && (
                  <p className={`max-w-[86%] whitespace-pre-wrap break-words rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed ${m.role === 'user' ? 'rounded-br-md bg-paper text-ink' : 'rounded-bl-md border border-line bg-surface'}`}>{m.content}</p>
                )}
                {m.content && <span className="mt-1 px-1 text-[11px] text-muted">{m.role === 'user' ? 'You' : 'ImpactX'} · {time(m.ts)}</span>}
                {m.failed && m === last && !streaming && (
                  <button type="button" onClick={retry} className="mt-1.5 inline-flex min-h-9 items-center gap-1.5 rounded-full border border-paper/30 px-3.5 text-xs font-semibold transition-colors hover:bg-paper hover:text-ink"><RotateCcw aria-hidden className="size-3.5" />Try again</button>
                )}
              </div>
            ))}
            {typing && (
              <div className="px-4" role="status" aria-label="ImpactX is typing">
                <span className="inline-flex gap-1.5 rounded-2xl rounded-bl-md border border-line bg-surface px-4 py-3.5">
                  {[0, 1, 2].map((i) => <i key={i} className="size-1.5 animate-bounce rounded-full bg-muted motion-reduce:animate-none" style={{ animationDelay: `${i * 0.15}s` }} />)}
                </span>
              </div>
            )}
            {lead && !streaming && <LeadCard lead={lead} state={leadState} error={leadError} onConfirm={confirmLead} onEdit={edit} />}
            {!started && (
              <div className="flex flex-wrap gap-2 px-4">
                {chips.map((c) => <button key={c} type="button" onClick={() => send(c)} className="min-h-10 rounded-full border border-paper/30 px-4 text-sm font-medium transition-colors hover:bg-paper hover:text-ink">{c}</button>)}
              </div>
            )}
          </div>

          <div className="border-t border-line p-3">
            <div className="mb-2.5 flex gap-2 text-[13px]">
              <button type="button" disabled={streaming} onClick={() => send("I'd like to request a quote.")} className="min-h-9 rounded-full bg-red px-3.5 font-semibold transition-colors hover:bg-paper hover:text-ink disabled:opacity-50">Request a quote</button>
              <Link to="/contact" onClick={() => setOpen(false)} className="inline-flex min-h-9 items-center rounded-full border border-paper/30 px-3.5 font-semibold transition-colors hover:bg-paper hover:text-ink">Contact ImpactX</Link>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); submit() }} className="flex items-end gap-2 rounded-2xl border border-line bg-surface p-1.5 focus-within:border-paper/50">
              <label htmlFor="chat-input" className="sr-only">Message</label>
              <textarea id="chat-input" ref={input} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={onKey} rows={1} maxLength={1000} placeholder="Type your message"
                className="max-h-[120px] min-h-11 flex-1 resize-none bg-transparent px-3 py-2.5 text-[15px] outline-none placeholder:text-muted/70" />
              <button type="submit" disabled={!text.trim() || streaming} aria-label="Send message" className="grid size-11 shrink-0 place-items-center rounded-xl bg-red text-paper transition-colors hover:bg-paper hover:text-ink disabled:opacity-40 disabled:hover:bg-red disabled:hover:text-paper"><SendHorizontal aria-hidden className="size-5" /></button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
