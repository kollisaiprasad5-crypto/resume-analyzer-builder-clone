"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  FileText,
  User,
  LogOut,
  Home,
  Plus,
  Trash2,
  Eye,
  Download,
  Palette,
  Layout,
  Save,
  ArrowLeft,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface PersonalInfo {
  name: string
  email: string
  phone: string
  location: string
  summary: string
}

interface Experience {
  id: string
  company: string
  position: string
  startDate: string
  endDate: string
  description: string
}

interface Education {
  id: string
  institution: string
  degree: string
  startDate: string
  endDate: string
}

interface Skill {
  id: string
  name: string
  level: string
}

const templates = [
  {
    id: "modern",
    name: "Modern Professional",
    preview: "/placeholder.svg?height=300&width=200",
    description: "Clean, modern design perfect for tech and business roles",
  },
  {
    id: "creative",
    name: "Creative Designer",
    preview: "/placeholder.svg?height=300&width=200",
    description: "Eye-catching design for creative professionals",
  },
  {
    id: "executive",
    name: "Executive",
    preview: "/placeholder.svg?height=300&width=200",
    description: "Sophisticated layout for senior-level positions",
  },
  {
    id: "minimal",
    name: "Minimal",
    preview: "/placeholder.svg?height=300&width=200",
    description: "Simple, clean design that focuses on content",
  },
]

export default function ResumeBuilderPage() {
  const [user, setUser] = useState<any>(null)
  const [selectedTemplate, setSelectedTemplate] = useState("modern")
  const [currentStep, setCurrentStep] = useState(0)
  const router = useRouter()

  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
    name: "",
    email: "",
    phone: "",
    location: "",
    summary: "",
  })

  const [experiences, setExperiences] = useState<Experience[]>([
    { id: "1", company: "", position: "", startDate: "", endDate: "", description: "" },
  ])

  const [education, setEducation] = useState<Education[]>([
    { id: "1", institution: "", degree: "", startDate: "", endDate: "" },
  ])

  const [skills, setSkills] = useState<Skill[]>([{ id: "1", name: "", level: "Beginner" }])

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/auth/signin")
    } else {
      setUser(JSON.parse(userData))
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  const addExperience = () => {
    setExperiences([
      ...experiences,
      {
        id: Date.now().toString(),
        company: "",
        position: "",
        startDate: "",
        endDate: "",
        description: "",
      },
    ])
  }

  const removeExperience = (id: string) => {
    setExperiences(experiences.filter((exp) => exp.id !== id))
  }

  const updateExperience = (id: string, field: keyof Experience, value: string) => {
    setExperiences(experiences.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp)))
  }

  const addEducation = () => {
    setEducation([
      ...education,
      {
        id: Date.now().toString(),
        institution: "",
        degree: "",
        startDate: "",
        endDate: "",
      },
    ])
  }

  const removeEducation = (id: string) => {
    setEducation(education.filter((edu) => edu.id !== id))
  }

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    setEducation(education.map((edu) => (edu.id === id ? { ...edu, [field]: value } : edu)))
  }

  const addSkill = () => {
    setSkills([
      ...skills,
      {
        id: Date.now().toString(),
        name: "",
        level: "Beginner",
      },
    ])
  }

  const removeSkill = (id: string) => {
    setSkills(skills.filter((skill) => skill.id !== id))
  }

  const updateSkill = (id: string, field: keyof Skill, value: string) => {
    setSkills(skills.map((skill) => (skill.id === id ? { ...skill, [field]: value } : skill)))
  }

  const steps = [
    { title: "Template", icon: <Layout className="w-4 h-4" /> },
    { title: "Personal Info", icon: <User className="w-4 h-4" /> },
    { title: "Experience", icon: <FileText className="w-4 h-4" /> },
    { title: "Education", icon: <FileText className="w-4 h-4" /> },
    { title: "Skills", icon: <FileText className="w-4 h-4" /> },
    { title: "Preview", icon: <Eye className="w-4 h-4" /> },
  ]

  if (!user) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              ATS Tracker + Resume Builder
            </span>
          </div>
          <nav className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <Home className="w-4 h-4 mr-2" />
                Home
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                <FileText className="w-4 h-4 mr-2" />
                Dashboard
              </Button>
            </Link>
            <div className="flex items-center space-x-2">
              <User className="w-4 h-4" />
              <span className="text-sm font-medium">{user.name}</span>
            </div>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4" />
            </Button>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Resume Builder</h1>
          <p className="text-gray-600">Create a professional, ATS-optimized resume with our templates</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    index <= currentStep ? "bg-blue-600 border-blue-600 text-white" : "border-gray-300 text-gray-400"
                  }`}
                >
                  {step.icon}
                </div>
                <span
                  className={`ml-2 text-sm font-medium ${index <= currentStep ? "text-blue-600" : "text-gray-400"}`}
                >
                  {step.title}
                </span>
                {index < steps.length - 1 && (
                  <div className={`w-12 h-0.5 mx-4 ${index < currentStep ? "bg-blue-600" : "bg-gray-300"}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <Card className="shadow-lg border-0">
              <CardContent className="p-6">
                {/* Template Selection */}
                {currentStep === 0 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold mb-4">Choose a Template</h3>
                      <div className="grid md:grid-cols-2 gap-6">
                        {templates.map((template) => (
                          <div
                            key={template.id}
                            className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                              selectedTemplate === template.id
                                ? "border-blue-600 bg-blue-50"
                                : "border-gray-200 hover:border-gray-300"
                            }`}
                            onClick={() => setSelectedTemplate(template.id)}
                          >
                            <img
                              src={template.preview || "/placeholder.svg"}
                              alt={template.name}
                              className="w-full h-48 object-cover rounded-lg mb-3"
                            />
                            <h4 className="font-semibold mb-2">{template.name}</h4>
                            <p className="text-sm text-gray-600">{template.description}</p>
                            {selectedTemplate === template.id && <Badge className="mt-2 bg-blue-600">Selected</Badge>}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Personal Information */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold mb-4">Personal Information</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          value={personalInfo.name}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, name: e.target.value })}
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={personalInfo.email}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })}
                          placeholder="john@example.com"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          value={personalInfo.phone}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <Input
                          id="location"
                          value={personalInfo.location}
                          onChange={(e) => setPersonalInfo({ ...personalInfo, location: e.target.value })}
                          placeholder="New York, NY"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="summary">Professional Summary</Label>
                      <Textarea
                        id="summary"
                        value={personalInfo.summary}
                        onChange={(e) => setPersonalInfo({ ...personalInfo, summary: e.target.value })}
                        placeholder="Brief summary of your professional background and key achievements..."
                        rows={4}
                      />
                    </div>
                  </div>
                )}

                {/* Experience */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold">Work Experience</h3>
                      <Button onClick={addExperience} size="sm">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Experience
                      </Button>
                    </div>
                    {experiences.map((exp, index) => (
                      <Card key={exp.id} className="border border-gray-200">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-4">
                            <h4 className="font-medium">Experience {index + 1}</h4>
                            {experiences.length > 1 && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeExperience(exp.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                          <div className="grid md:grid-cols-2 gap-4 mb-4">
                            <div className="space-y-2">
                              <Label>Company</Label>
                              <Input
                                value={exp.company}
                                onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                                placeholder="Company Name"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>Position</Label>
                              <Input
                                value={exp.position}
                                onChange={(e) => updateExperience(exp.id, "position", e.target.value)}
                                placeholder="Job Title"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>Start Date</Label>
                              <Input
                                type="month"
                                value={exp.startDate}
                                onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>End Date</Label>
                              <Input
                                type="month"
                                value={exp.endDate}
                                onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)}
                                placeholder="Leave empty if current"
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label>Description</Label>
                            <Textarea
                              value={exp.description}
                              onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                              placeholder="Describe your responsibilities and achievements..."
                              rows={3}
                            />
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}

                {/* Education */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold">Education</h3>
                      <Button onClick={addEducation} size="sm">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Education
                      </Button>
                    </div>
                    {education.map((edu, index) => (
                      <Card key={edu.id} className="border border-gray-200">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-4">
                            <h4 className="font-medium">Education {index + 1}</h4>
                            {education.length > 1 && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeEducation(edu.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label>Institution</Label>
                              <Input
                                value={edu.institution}
                                onChange={(e) => updateEducation(edu.id, "institution", e.target.value)}
                                placeholder="University Name"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>Degree</Label>
                              <Input
                                value={edu.degree}
                                onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                                placeholder="Bachelor of Science in Computer Science"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>Start Date</Label>
                              <Input
                                type="month"
                                value={edu.startDate}
                                onChange={(e) => updateEducation(edu.id, "startDate", e.target.value)}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label>End Date</Label>
                              <Input
                                type="month"
                                value={edu.endDate}
                                onChange={(e) => updateEducation(edu.id, "endDate", e.target.value)}
                              />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}

                {/* Skills */}
                {currentStep === 4 && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold">Skills</h3>
                      <Button onClick={addSkill} size="sm">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Skill
                      </Button>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      {skills.map((skill, index) => (
                        <Card key={skill.id} className="border border-gray-200">
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between mb-3">
                              <h4 className="font-medium">Skill {index + 1}</h4>
                              {skills.length > 1 && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => removeSkill(skill.id)}
                                  className="text-red-600 hover:text-red-700"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              )}
                            </div>
                            <div className="space-y-3">
                              <div className="space-y-2">
                                <Label>Skill Name</Label>
                                <Input
                                  value={skill.name}
                                  onChange={(e) => updateSkill(skill.id, "name", e.target.value)}
                                  placeholder="JavaScript, Python, etc."
                                />
                              </div>
                              <div className="space-y-2">
                                <Label>Proficiency Level</Label>
                                <select
                                  value={skill.level}
                                  onChange={(e) => updateSkill(skill.id, "level", e.target.value)}
                                  className="w-full p-2 border border-gray-300 rounded-md"
                                >
                                  <option value="Beginner">Beginner</option>
                                  <option value="Intermediate">Intermediate</option>
                                  <option value="Advanced">Advanced</option>
                                  <option value="Expert">Expert</option>
                                </select>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {/* Preview */}
                {currentStep === 5 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold">Resume Preview</h3>
                    <div className="bg-white border rounded-lg p-8 shadow-sm">
                      <div className="space-y-6">
                        {/* Header */}
                        <div className="text-center border-b pb-4">
                          <h1 className="text-2xl font-bold text-gray-900">{personalInfo.name || "Your Name"}</h1>
                          <div className="flex justify-center space-x-4 text-sm text-gray-600 mt-2">
                            <span>{personalInfo.email}</span>
                            <span>{personalInfo.phone}</span>
                            <span>{personalInfo.location}</span>
                          </div>
                        </div>

                        {/* Summary */}
                        {personalInfo.summary && (
                          <div>
                            <h2 className="text-lg font-semibold text-gray-900 mb-2">Professional Summary</h2>
                            <p className="text-gray-700">{personalInfo.summary}</p>
                          </div>
                        )}

                        {/* Experience */}
                        {experiences.some((exp) => exp.company || exp.position) && (
                          <div>
                            <h2 className="text-lg font-semibold text-gray-900 mb-3">Work Experience</h2>
                            <div className="space-y-4">
                              {experiences
                                .filter((exp) => exp.company || exp.position)
                                .map((exp) => (
                                  <div key={exp.id}>
                                    <div className="flex justify-between items-start mb-1">
                                      <h3 className="font-medium text-gray-900">{exp.position}</h3>
                                      <span className="text-sm text-gray-600">
                                        {exp.startDate} - {exp.endDate || "Present"}
                                      </span>
                                    </div>
                                    <p className="text-gray-700 font-medium mb-2">{exp.company}</p>
                                    {exp.description && <p className="text-gray-600 text-sm">{exp.description}</p>}
                                  </div>
                                ))}
                            </div>
                          </div>
                        )}

                        {/* Education */}
                        {education.some((edu) => edu.institution || edu.degree) && (
                          <div>
                            <h2 className="text-lg font-semibold text-gray-900 mb-3">Education</h2>
                            <div className="space-y-3">
                              {education
                                .filter((edu) => edu.institution || edu.degree)
                                .map((edu) => (
                                  <div key={edu.id}>
                                    <div className="flex justify-between items-start">
                                      <div>
                                        <h3 className="font-medium text-gray-900">{edu.degree}</h3>
                                        <p className="text-gray-700">{edu.institution}</p>
                                      </div>
                                      <span className="text-sm text-gray-600">
                                        {edu.startDate} - {edu.endDate}
                                      </span>
                                    </div>
                                  </div>
                                ))}
                            </div>
                          </div>
                        )}

                        {/* Skills */}
                        {skills.some((skill) => skill.name) && (
                          <div>
                            <h2 className="text-lg font-semibold text-gray-900 mb-3">Skills</h2>
                            <div className="flex flex-wrap gap-2">
                              {skills
                                .filter((skill) => skill.name)
                                .map((skill) => (
                                  <Badge key={skill.id} variant="secondary">
                                    {skill.name} ({skill.level})
                                  </Badge>
                                ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                    disabled={currentStep === 0}
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Previous
                  </Button>

                  {currentStep < steps.length - 1 ? (
                    <Button
                      onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    >
                      Next
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <div className="flex space-x-3">
                      <Button variant="outline">
                        <Save className="w-4 h-4 mr-2" />
                        Save Draft
                      </Button>
                      <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                        <Download className="w-4 h-4 mr-2" />
                        Download Resume
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Template Preview */}
          <div className="lg:col-span-1">
            <Card className="shadow-lg border-0 sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Palette className="w-5 h-5 mr-2 text-purple-600" />
                  Template Preview
                </CardTitle>
                <CardDescription>{templates.find((t) => t.id === selectedTemplate)?.name}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={templates.find((t) => t.id === selectedTemplate)?.preview || "/placeholder.svg"}
                    alt="Template Preview"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium">{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
