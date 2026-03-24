import { useEffect, useRef } from 'react'
import ReactMarkdown from 'react-markdown'
import TypingIndicator from './TypingIndicator'

function MessageBubble({ message }) {
  const isUser = message.role === 'user'
  const isError = message.status === 'error'

  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] md:max-w-[70%] rounded-2xl px-4 py-3 text-sm shadow-sm transition-all duration-200 ${
          isUser
            ? 'rounded-br-md bg-indigo-600 text-white'
            : isError
              ? 'rounded-bl-md border border-red-500/40 bg-red-500/10 text-red-200'
              : 'rounded-bl-md border border-white/10 bg-zinc-800 text-zinc-100'
        }`}
      >
        <div className={`markdown-body ${isUser ? 'markdown-user' : 'markdown-ai'}`}>
          <ReactMarkdown
            components={{
              h1: ({ children }) => <h1>{children}</h1>,
              h2: ({ children }) => <h2>{children}</h2>,
              h3: ({ children }) => <h3>{children}</h3>,
              p: ({ children }) => <p>{children}</p>,
              ul: ({ children }) => <ul>{children}</ul>,
              ol: ({ children }) => <ol>{children}</ol>,
              li: ({ children }) => <li>{children}</li>,
              blockquote: ({ children }) => <blockquote>{children}</blockquote>,
              pre: ({ children }) => <pre>{children}</pre>,
              code: ({ children }) => <code>{children}</code>,
              hr: () => <hr />,
              a: ({ href, children }) => (
                <a href={href} target="_blank" rel="noreferrer">
                  {children}
                </a>
              ),
              table: ({ children }) => (
                <div className="table-wrap">
                  <table>{children}</table>
                </div>
              ),
              thead: ({ children }) => <thead>{children}</thead>,
              tbody: ({ children }) => <tbody>{children}</tbody>,
              tr: ({ children }) => <tr>{children}</tr>,
              th: ({ children }) => <th>{children}</th>,
              td: ({ children }) => <td>{children}</td>,
            }}
          >
            {message.content}
          </ReactMarkdown>
        </div>
        {message.sources && message.sources.length > 0 && (
          <div className="mt-3 border-t border-white/10 pt-2 text-xs text-zinc-400">
            <div className="mb-1 font-medium text-zinc-300">Sources:</div>
            <div className="flex flex-wrap gap-2">
              {message.sources.map((_, i) => (
                <span
                  key={i}
                  className="rounded-md bg-zinc-700 px-2 py-1 text-xs hover:bg-zinc-600 transition"
                >
                  📄 Page {i + 1}
                </span>
              ))}
            </div>
          </div>
        )}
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
    <section className="flex-1 overflow-y-auto scrollbar-thin">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-4 px-4 py-6 pb-28">
        {messages.length === 0 ? (
          <div className="mx-auto mt-10 w-full max-w-xl rounded-2xl border border-white/10 bg-zinc-900/60 p-6 text-center shadow-sm">
            <h2 className="mb-2 text-lg font-semibold text-zinc-100">
              Start a conversation
            </h2>
            <p className="text-sm text-zinc-400">
              Upload a document from the sidebar, then ask questions to chat with your AI assistant.
            </p>
          </div>
        ) : (
          messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))
        )}

        {isThinking && <TypingIndicator />}

        <div ref={listEndRef} />
      </div>
    </section>
  )
}