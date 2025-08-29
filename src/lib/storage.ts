export type Account = {
  accountName: string
  accountNumber: string
  accountType: 'savings'|'current'|'credit'|''
  bankName: string
  balance: number
  notes?: string
}

export type Settings = {
  currency: 'INR'|'USD'|'EUR'
  language: 'en'|'hi'|'ta'
  theme: 'light'|'dark'
}

export const getAccounts = (): Account[] => JSON.parse(localStorage.getItem('accounts') || '[]')
export const saveAccounts = (items: Account[]) => localStorage.setItem('accounts', JSON.stringify(items))

export const getSettings = (): Partial<Settings> => JSON.parse(localStorage.getItem('settings') || '{}')
export const saveSettings = (s: Partial<Settings>) => localStorage.setItem('settings', JSON.stringify(s))

export const currencySymbol = (code?: string) => (code==='USD'?'$':code==='EUR'?'€':'₹')
