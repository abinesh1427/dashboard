import { useEffect, useState } from 'react'
import { getSettings, saveSettings } from '../lib/storage'

type Currency = "INR" | "USD" | "EUR"
type Language = "en" | "hi" | "ta"
type Theme = "light" | "dark"

export default function Settings() {
  const [currency, setCurrency] = useState<Currency>("INR")
  const [language, setLanguage] = useState<Language>("en")
  const [theme, setTheme] = useState<Theme>("light")
  const [ok, setOk] = useState("")

  useEffect(() => {
    const s = getSettings()
    if (s.currency && ["INR", "USD", "EUR"].includes(s.currency)) {
      setCurrency(s.currency as Currency)
    }
    if (s.language && ["en", "hi", "ta"].includes(s.language)) {
      setLanguage(s.language as Language)
    }
    if (s.theme && ["light", "dark"].includes(s.theme)) {
      setTheme(s.theme as Theme)
    }
  }, [])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    saveSettings({ currency, language, theme })
    setOk("Settings saved!")
    document.documentElement.classList.toggle("dark", theme === "dark")
  }

  return (
    <div className="max-w-lg mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Account Preferences</h2>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Currency</label>
          <select
            className="input"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as Currency)}
          >
            <option value="INR">₹ INR</option>
            <option value="USD">$ USD</option>
            <option value="EUR">€ EUR</option>
          </select>
        </div>
        <div>
          <label className="block mb-1 font-medium">Language</label>
          <select
            className="input"
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
          >
            <option value="en">English</option>
            <option value="hi">Hindi</option>
            <option value="ta">Tamil</option>
          </select>
        </div>
        <div>
          <label className="block mb-1 font-medium">Theme</label>
          <select
            className="input"
            value={theme}
            onChange={(e) => setTheme(e.target.value as Theme)}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>
        <button className="btn w-full">Save Settings</button>
        {ok && <p className="text-green-600">{ok}</p>}
      </form>
    </div>
  )
}
