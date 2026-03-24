import { useRef, useState } from 'react'

export default function ChatComposer({ disabled, onSend, placeholder }) {
  const [text, setText] = useState('')
  const textareaRef = useRef(null)

  const autoResize = () => {
    const textarea = textareaRef.current
    if (!textarea) return
    textarea.style.height = '0px'
    textarea.style.height = `${Math.min(textarea.scrollHeight, 180)}px`
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const question = text.trim()
    if (!question || disabled) return

    setText('')
    if (textareaRef.current) {
      textareaRef.current.style.height = '0px'
    }
    await onSend(question)
  }

  const handleChange = (event) => {
    setText(event.target.value)
    autoResize()
  }

  return (
    <div className="sticky bottom-0 border-t border-white/10 bg-zinc-950/90 backdrop-blur">
      <form onSubmit={handleSubmit} className="mx-auto w-full max-w-4xl px-4 py-4">
        <div className="flex items-end gap-3 rounded-2xl border border-white/10 bg-zinc-900 p-3 shadow-lg shadow-black/20">
          <textarea
            ref={textareaRef}
            value={text}
            onChange={handleChange}
            rows={1}
            disabled={disabled}
            placeholder={placeholder}
            className="max-h-[180px] min-h-[42px] flex-1 resize-none bg-transparent px-1 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 disabled:cursor-not-allowed"
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault()
                handleSubmit(event)
              }
            }}
          />
          <button
            type="submit"
            disabled={disabled || !text.trim()}
            className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Send
          </button>
        </div>
      </form>
    </div>
  )
}
