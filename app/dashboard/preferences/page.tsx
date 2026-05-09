import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const jobTypes = [
  { id: "fulltime", label: "Full-time" },
  { id: "parttime", label: "Part-time" },
  { id: "contract", label: "Contract" },
  { id: "remote", label: "Remote" },
  { id: "hybrid", label: "Hybrid" },
  { id: "onsite", label: "On-site" },
]

export default function PreferencesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Job Preferences</h1>
        <p className="text-muted-foreground">Configure your job search criteria</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Job Titles</CardTitle>
            <CardDescription>Enter the positions you&apos;re looking for</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title1">Primary Job Title</Label>
              <Input
                id="title1"
                placeholder="e.g., Frontend Developer"
                defaultValue="Senior Frontend Developer"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="title2">Secondary Job Title</Label>
              <Input
                id="title2"
                placeholder="e.g., React Developer"
                defaultValue="Full Stack Engineer"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="title3">Additional Title (Optional)</Label>
              <Input
                id="title3"
                placeholder="e.g., Software Engineer"
                defaultValue="React Developer"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Location</CardTitle>
            <CardDescription>Set your preferred work locations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="location">Preferred Location</Label>
              <Input
                id="location"
                placeholder="e.g., San Francisco, CA"
                defaultValue="San Francisco, CA"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="radius">Search Radius</Label>
              <Select defaultValue="50">
                <SelectTrigger>
                  <SelectValue placeholder="Select radius" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10 miles</SelectItem>
                  <SelectItem value="25">25 miles</SelectItem>
                  <SelectItem value="50">50 miles</SelectItem>
                  <SelectItem value="100">100 miles</SelectItem>
                  <SelectItem value="anywhere">Anywhere</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Job Type</CardTitle>
            <CardDescription>Select the types of positions you&apos;re interested in</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {jobTypes.map((type) => (
                <div key={type.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={type.id}
                    defaultChecked={["fulltime", "remote", "hybrid"].includes(type.id)}
                  />
                  <Label htmlFor={type.id} className="font-normal">
                    {type.label}
                  </Label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Salary Range</CardTitle>
            <CardDescription>Set your expected compensation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="minSalary">Minimum</Label>
                <Input
                  id="minSalary"
                  type="number"
                  placeholder="80,000"
                  defaultValue="120000"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="maxSalary">Maximum</Label>
                <Input
                  id="maxSalary"
                  type="number"
                  placeholder="150,000"
                  defaultValue="180000"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="currency">Currency</Label>
              <Select defaultValue="usd">
                <SelectTrigger>
                  <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="usd">USD ($)</SelectItem>
                  <SelectItem value="eur">EUR (€)</SelectItem>
                  <SelectItem value="gbp">GBP (£)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Experience Level</CardTitle>
            <CardDescription>Select your experience level</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="experience">Years of Experience</Label>
              <Select defaultValue="senior">
                <SelectTrigger>
                  <SelectValue placeholder="Select level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="entry">Entry Level (0-2 years)</SelectItem>
                  <SelectItem value="mid">Mid Level (3-5 years)</SelectItem>
                  <SelectItem value="senior">Senior (5-8 years)</SelectItem>
                  <SelectItem value="lead">Lead/Principal (8+ years)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Keywords</CardTitle>
            <CardDescription>Add skills and keywords to match</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="skills">Skills (comma separated)</Label>
              <Input
                id="skills"
                placeholder="React, TypeScript, Node.js"
                defaultValue="React, TypeScript, Next.js, Node.js, GraphQL"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="exclude">Exclude Keywords</Label>
              <Input
                id="exclude"
                placeholder="Keywords to avoid"
                defaultValue="intern, junior, php"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end gap-4">
        <Button variant="outline">Reset to Defaults</Button>
        <Button>Save Preferences</Button>
      </div>
    </div>
  )
}
