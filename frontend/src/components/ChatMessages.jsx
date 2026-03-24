import { useEffect, useRef } from 'react'
import ReactMarkdown from 'react-markdown'
import TypingIndicator from './TypingIndicator'

function MessageBubble({ message }) {
  const isUser = message.role === 'user'
  const isError = message.status === 'error'

  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm transition-all md:max-w-[70%] ${
          isUser
            ? 'rounded-br-md bg-indigo-600 text-white'
            : isError
              ? 'rounded-bl-md border border-red-500/40 bg-red-500/10 text-red-200'
              : 'rounded-bl-md border border-white/10 bg-zinc-800 text-zinc-100'
        }`}
      >
        <ReactMarkdown className="prose prose-invert prose-sm max-w-none break-words">
          {message.content}
        </ReactMarkdown>
      </div>
    </div>
  )
}

export default function ChatMessages({ messages, isThinking }) {
  const listEndRef = useRef(null)

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, isThinking])

  return (
    <section className="scrollbar-thin flex-1 overflow-y-auto">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-4 px-4 py-6 pb-28">
        {messages.length === 0 ? (
          <div className="mx-auto mt-10 w-full max-w-xl rounded-2xl border border-white/10 bg-zinc-900/60 p-6 text-center shadow-sm">
            <h2 className="mb-2 text-lg font-semibold text-zinc-100">Start a conversation</h2>
            <p className="text-sm text-zinc-400">
              Upload a document from the sidebar, then ask questions to chat with your AI assistant.
            </p>
          </div>
        ) : (
          messages.map((message) => <MessageBubble key={message.id} message={message} />)
        )}

        {isThinking && <TypingIndicator />}
        <div ref={listEndRef} />
      </div>
    </section>
  )
}
