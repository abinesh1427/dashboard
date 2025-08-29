export default function Messages() {
  const items = [
    { from: 'support@company.com', message: 'Your subscription is expiring soon.' },
    { from: 'teamlead@company.com', message: 'Project deadline extended to next week.' },
    { from: 'hr@company.com', message: 'Don’t forget to update your profile.' },
  ]

  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold">Recent Messages</h2>
      {items.map((m,i)=> (
        <div key={i} className="card">
          <div><strong>From:</strong> {m.from}</div>
          <div><strong>Message:</strong> {m.message}</div>
        </div>
      ))}
    </div>
  )
}
