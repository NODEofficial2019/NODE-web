'use client'

import { useState } from 'react'

const inputClass =
  'w-full rounded-sm border bg-background px-4 py-3 text-base outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30'

export function ContactForm() {
  const [sent, setSent] = useState(false)

  if (sent) {
    return (
      <div className="flex flex-col gap-4 rounded-sm bg-muted p-8" role="status">
        <p className="text-lg font-bold">お問い合わせありがとうございました。</p>
        <button type="button" onClick={() => setSent(false)} className="w-fit text-sm font-bold text-primary">
          フォームに戻る
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setSent(true)
      }}
      className="flex flex-col gap-8"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="company" className="text-sm font-bold">
            会社・団体名
          </label>
          <input id="company" name="company" autoComplete="organization" className={inputClass} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-bold">
            お名前 <span className="text-accent">（必須）</span>
          </label>
          <input id="name" name="name" required autoComplete="name" className={inputClass} />
        </div>
        <div className="flex flex-col gap-2 md:col-span-2">
          <label htmlFor="email" className="text-sm font-bold">
            メールアドレス <span className="text-accent">（必須）</span>
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
        </div>
        <div className="flex flex-col gap-2 md:col-span-2">
          <label htmlFor="message" className="text-sm font-bold">
            お問い合わせ内容 <span className="text-accent">（必須）</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            className={inputClass}
          />
        </div>
      </div>

      <p className="prose-width text-xs leading-relaxed text-muted-foreground">
        営業・広告目的のご連絡はご遠慮ください。いただいた情報はプライバシーポリシーに基づき取り扱います。
      </p>

      <button
        type="submit"
        className="w-full rounded-sm bg-primary px-8 py-4 font-bold text-primary-foreground transition-opacity hover:opacity-90 md:w-fit"
      >
        送信する
      </button>
    </form>
  )
}
