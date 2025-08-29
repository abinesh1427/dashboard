import { useState } from 'react'
import { Account as AccountT, getAccounts, saveAccounts } from '../lib/storage'

const empty: AccountT = { accountName:'', accountNumber:'', accountType:'', bankName:'', balance:0, notes:'' }

export default function Account() {
  const [form, setForm] = useState<AccountT>(empty)
  const [ok, setOk] = useState('')
  const onChange = (k: keyof AccountT, v: any) => setForm(f => ({...f, [k]: v}))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const list = getAccounts()
    list.push(form)
    saveAccounts(list)
    setOk('Saved!')
    setForm(empty)
  }

  return (
    <div className="max-w-xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">General Account Details</h2>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Account Name</label>
          <input className="input" value={form.accountName} onChange={e=>onChange('accountName', e.target.value)} required />
        </div>
        <div>
          <label className="block mb-1 font-medium">Account Number</label>
          <input className="input" value={form.accountNumber} onChange={e=>onChange('accountNumber', e.target.value)} required />
        </div>
        <div>
          <label className="block mb-1 font-medium">Account Type</label>
          <select className="input" value={form.accountType} onChange={e=>onChange('accountType', e.target.value as any)} required>
            <option value="">Select Type</option>
            <option value="savings">Savings</option>
            <option value="current">Current</option>
            <option value="credit">Credit</option>
          </select>
        </div>
        <div>
          <label className="block mb-1 font-medium">Bank Name</label>
          <input className="input" value={form.bankName} onChange={e=>onChange('bankName', e.target.value)} required />
        </div>
        <div>
          <label className="block mb-1 font-medium">Initial Balance (₹)</label>
          <input className="input" type="number" value={form.balance} onChange={e=>onChange('balance', Number(e.target.value))} required />
        </div>
        <div>
          <label className="block mb-1 font-medium">Notes</label>
          <textarea className="input" rows={4} value={form.notes} onChange={e=>onChange('notes', e.target.value)} placeholder="Optional notes..."></textarea>
        </div>
        <button className="btn w-full">Save Account</button>
        {ok && <p className="text-green-600">{ok}</p>}
      </form>
    </div>
  )
}
