import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const applicationLogs = [
  {
    id: "APP-001",
    company: "TechCorp Inc.",
    position: "Senior Frontend Developer",
    location: "San Francisco, CA",
    status: "Applied",
    appliedAt: "May 9, 2024 10:23 AM",
    source: "LinkedIn",
  },
  {
    id: "APP-002",
    company: "StartupXYZ",
    position: "Full Stack Engineer",
    location: "Remote",
    status: "Viewed",
    appliedAt: "May 9, 2024 08:15 AM",
    source: "Indeed",
  },
  {
    id: "APP-003",
    company: "MegaSoft",
    position: "React Developer",
    location: "New York, NY",
    status: "Interview",
    appliedAt: "May 8, 2024 02:45 PM",
    source: "Company Website",
  },
  {
    id: "APP-004",
    company: "CloudBase",
    position: "Software Engineer",
    location: "Seattle, WA",
    status: "Applied",
    appliedAt: "May 8, 2024 11:30 AM",
    source: "LinkedIn",
  },
  {
    id: "APP-005",
    company: "DataFlow",
    position: "Frontend Engineer",
    location: "Austin, TX",
    status: "Rejected",
    appliedAt: "May 7, 2024 09:20 AM",
    source: "Glassdoor",
  },
  {
    id: "APP-006",
    company: "AI Labs",
    position: "UI Engineer",
    location: "Remote",
    status: "Interview",
    appliedAt: "May 6, 2024 03:15 PM",
    source: "LinkedIn",
  },
  {
    id: "APP-007",
    company: "FinTech Pro",
    position: "Senior React Developer",
    location: "Chicago, IL",
    status: "Applied",
    appliedAt: "May 6, 2024 10:00 AM",
    source: "Indeed",
  },
  {
    id: "APP-008",
    company: "GameStudio",
    position: "Frontend Developer",
    location: "Los Angeles, CA",
    status: "Viewed",
    appliedAt: "May 5, 2024 04:30 PM",
    source: "Company Website",
  },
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

export default function LogsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Apply Logs</h1>
        <p className="text-muted-foreground">Track all your job applications</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Application History</CardTitle>
              <CardDescription>A complete log of all auto-applied jobs</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Input
                placeholder="Search applications..."
                className="w-64"
              />
              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="applied">Applied</SelectItem>
                  <SelectItem value="viewed">Viewed</SelectItem>
                  <SelectItem value="interview">Interview</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Position</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Applied At</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {applicationLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {log.id}
                  </TableCell>
                  <TableCell className="font-medium">{log.company}</TableCell>
                  <TableCell>{log.position}</TableCell>
                  <TableCell className="text-muted-foreground">{log.location}</TableCell>
                  <TableCell className="text-muted-foreground">{log.source}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(log.status)}>{log.status}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{log.appliedAt}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Showing 8 of 247 applications
            </p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>
                Previous
              </Button>
              <Button variant="outline" size="sm">
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
