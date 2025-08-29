import { getAccounts, currencySymbol } from '../lib/storage'

export default function Reports() {
  const accounts = getAccounts()
  const C = currencySymbol(JSON.parse(localStorage.getItem('settings')||'{}').currency)

  return (
    <div className="card overflow-x-auto">
      <h2 className="text-xl font-semibold mb-4 text-center">Account Report Summary</h2>
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-brand text-white">
            <th className="text-left p-3">Account Name</th>
            <th className="text-left p-3">Account Number</th>
            <th className="text-left p-3">Type</th>
            <th className="text-left p-3">Bank</th>
            <th className="text-left p-3">Balance</th>
            <th className="text-left p-3">Notes</th>
          </tr>
        </thead>
        <tbody>
          {accounts.map((a,i)=> (
            <tr key={i} className="border-b">
              <td className="p-3">{a.accountName}</td>
              <td className="p-3">{a.accountNumber}</td>
              <td className="p-3 capitalize">{a.accountType}</td>
              <td className="p-3">{a.bankName}</td>
              <td className="p-3">{C}{Number(a.balance).toLocaleString()}</td>
              <td className="p-3">{a.notes || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {accounts.length===0 && <div className="text-center text-zinc-500 py-6">No reports available</div>}
    </div>
  )
}
