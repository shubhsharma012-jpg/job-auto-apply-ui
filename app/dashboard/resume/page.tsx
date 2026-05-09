import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const uploadedResumes = [
  {
    name: "John_Doe_Resume_2024.pdf",
    size: "245 KB",
    uploadedAt: "May 5, 2024",
    isDefault: true,
  },
  {
    name: "John_Doe_Resume_Tech.pdf",
    size: "198 KB",
    uploadedAt: "April 28, 2024",
    isDefault: false,
  },
]

export default function ResumePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Resume</h1>
        <p className="text-muted-foreground">Upload and manage your resumes</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upload New Resume</CardTitle>
          <CardDescription>
            Upload your resume in PDF, DOC, or DOCX format (max 5MB)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="size-12 rounded-full bg-secondary flex items-center justify-center">
                <svg
                  className="size-6 text-muted-foreground"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
              </div>
              <div>
                <p className="font-medium">Drop your resume here or click to browse</p>
                <p className="text-sm text-muted-foreground mt-1">
                  PDF, DOC, or DOCX up to 5MB
                </p>
              </div>
              <Button>Select File</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Your Resumes</CardTitle>
          <CardDescription>Manage your uploaded resumes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {uploadedResumes.map((resume, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-lg bg-secondary"
              >
                <div className="flex items-center gap-4">
                  <div className="size-10 rounded-lg bg-card flex items-center justify-center">
                    <svg
                      className="size-5 text-primary"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{resume.name}</p>
                      {resume.isDefault && (
                        <Badge variant="default">Default</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {resume.size} • Uploaded {resume.uploadedAt}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">
                    Preview
                  </Button>
                  <Button variant="ghost" size="sm">
                    Set Default
                  </Button>
                  <Button variant="ghost" size="sm" className="text-destructive">
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
