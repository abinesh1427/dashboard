import { useMemo } from 'react'
import { getAccounts, currencySymbol } from '../lib/storage'
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, PointElement, LineElement } from 'chart.js'
import { Doughnut, Bar, Line } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, PointElement, LineElement)

export default function Dashboard() {
  const accounts = getAccounts()
  const totalBalance = accounts.reduce((acc, a) => acc + (Number(a.balance)||0), 0)
  const last = accounts[accounts.length-1]
  const C = currencySymbol(JSON.parse(localStorage.getItem('settings')||'{}').currency)

  const gauge = (value: number, max: number) => ({
    labels: ['Value','Remainder'],
    datasets: [{ data: [value, Math.max(0, max-value)], backgroundColor: ['#2563eb','#e4e4e7'], borderWidth: 0 }]
  })

  const aging = useMemo(()=>({
    labels: ['Current','1-30','31-60','61-90','91+'],
    datasets: [
      { label: 'Accounts Receivable', data: [2.49,2.03,0.81,0.86,0.79], backgroundColor: '#2563eb' },
      { label: 'Accounts Payable', data: [1.34,0,0,0,0.46], backgroundColor: '#ef4444' }
    ]
  }), [])

  const working = useMemo(()=>({
    labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    datasets: [
      { label: 'Net Working Capital', data: [78,181,248,526,203,199,305,561,323,237,178,0], borderColor: '#f59e0b', tension: .3 },
      { label: 'Gross Working Capital', data: [79,136,126,199,199,290,310,570,400,220,200,60], borderColor: '#2563eb', tension: .3 }
    ]
  }), [])

  const pnl = useMemo(()=>({
    labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    datasets: [
      { label: 'Sales', data: [1.5,1.8,2.0,2.1,2.2,2.5,2.3,2.6,2.7,2.9,3.1,3.4], backgroundColor: '#22c55e', stack: 's' },
      { label: 'COGS', data: [0.8,0.9,1.0,1.1,1.2,1.1,1.2,1.3,1.4,1.6,1.8,2.0], backgroundColor: '#2563eb', stack: 's' },
      { label: 'OE', data: [0.3,0.4,0.5,0.4,0.4,0.6,0.7,0.7,0.8,0.8,0.9,1.0], backgroundColor: '#f59e0b', stack: 's' }
    ]
  }), [])

  return (
    <div className="space-y-6">
      {/* KPI */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="card">
          <div className="text-sm text-zinc-500">Total Accounts</div>
          <div className="text-2xl font-bold">{accounts.length}</div>
        </div>
        <div className="card">
          <div className="text-sm text-zinc-500">Total Balance</div>
          <div className="text-2xl font-bold">{C}{totalBalance.toLocaleString()}</div>
        </div>
        <div className="card">
          <div className="text-sm text-zinc-500">Last Added Account</div>
          <div className="text-2xl font-bold">{last ? `${last.accountName} (${last.accountType})` : '-'}</div>
        </div>
      </div>

      {/* Gauges */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="card"><div className="text-sm mb-2 font-medium">Current Ratio</div><Doughnut data={gauge(1.86, 3)} options={{cutout:'80%', plugins:{legend:{display:false}}}} /></div>
        <div className="card"><div className="text-sm mb-2 font-medium">DSI (Days Sales Inventory)</div><Doughnut data={gauge(10, 31)} options={{cutout:'80%', plugins:{legend:{display:false}}}} /></div>
        <div className="card"><div className="text-sm mb-2 font-medium">DSO (Days Sales Outstanding)</div><Doughnut data={gauge(7, 31)} options={{cutout:'80%', plugins:{legend:{display:false}}}} /></div>
        <div className="card"><div className="text-sm mb-2 font-medium">DPO (Days Payable Outstanding)</div><Doughnut data={gauge(28, 31)} options={{cutout:'80%', plugins:{legend:{display:false}}}} /></div>
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="card md:col-span-2">
          <div className="text-sm mb-2 font-medium">Total Accounts Receivable and Payable Aging</div>
          <Bar data={aging} options={{ responsive:true, scales:{ y:{ beginAtZero:true } } }} />
        </div>
        <div className="card">
          <div className="text-sm mb-2 font-medium">Net vs Gross Working Capital</div>
          <Line data={working} options={{ responsive:true, plugins:{ legend:{ position:'bottom' } } }} />
        </div>
        <div className="card md:col-span-3">
          <div className="text-sm mb-2 font-medium">Profit and Loss Summary</div>
          <Bar data={pnl} options={{ responsive:true, scales:{ x:{ stacked: true }, y:{ stacked: true } } }} />
        </div>
      </div>
    </div>
  )
}
