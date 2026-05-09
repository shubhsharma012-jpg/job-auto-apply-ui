import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const stats = [
  {
    title: "Applications Sent",
    value: "247",
    change: "+12 today",
    icon: (
      <svg className="size-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
      </svg>
    ),
  },
  {
    title: "Responses",
    value: "34",
    change: "14% rate",
    icon: (
      <svg className="size-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Interviews",
    value: "8",
    change: "3 scheduled",
    icon: (
      <svg className="size-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Success Rate",
    value: "23%",
    change: "+5% this week",
    icon: (
      <svg className="size-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
]

const recentActivity = [
  { company: "TechCorp Inc.", position: "Senior Frontend Developer", status: "Applied", time: "2 hours ago" },
  { company: "StartupXYZ", position: "Full Stack Engineer", status: "Viewed", time: "5 hours ago" },
  { company: "MegaSoft", position: "React Developer", status: "Interview", time: "1 day ago" },
  { company: "CloudBase", position: "Software Engineer", status: "Applied", time: "1 day ago" },
  { company: "DataFlow", position: "Frontend Engineer", status: "Rejected", time: "2 days ago" },
]

function getStatusVariant(status: string) {
  switch (status) {
    case "Interview":
      return "default"
    case "Viewed":
      return "secondary"
    case "Rejected":
      return "destructive"
    default:
      return "outline"
  }
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-muted-foreground">Overview of your job application activity</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              {stat.icon}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Your latest job applications and their status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-3 border-b border-border last:border-0"
              >
                <div className="space-y-1">
                  <p className="font-medium">{activity.position}</p>
                  <p className="text-sm text-muted-foreground">{activity.company}</p>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant={getStatusVariant(activity.status)}>
                    {activity.status}
                  </Badge>
                  <span className="text-sm text-muted-foreground w-24 text-right">
                    {activity.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
