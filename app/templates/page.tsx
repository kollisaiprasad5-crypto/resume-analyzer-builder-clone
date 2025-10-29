"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { LogOut } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import AIChatBox from "@/components/ai-chat-box"

export default function TemplatesPage() {
  const [user, setUser] = useState<any>(null)
  const [selectedTemplate, setSelectedTemplate] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    summary: "",
    experience: [{ company: "", position: "", duration: "", description: "" }],
    education: [{ school: "", degree: "", field: "", year: "" }],
    skills: "",
    projects: [{ name: "", description: "", technologies: "" }],
  })
  const router = useRouter()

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

  const handleExperienceChange = (idx: number, field: string, value: string) => {
    const newExperience = [...formData.experience]
    newExperience[idx] = { ...newExperience[idx], [field]: value }
    setFormData({ ...formData, experience: newExperience })
  }

  const handleEducationChange = (idx: number, field: string, value: string) => {
    const newEducation = [...formData.education]
    newEducation[idx] = { ...newEducation[idx], [field]: value }
    setFormData({ ...formData, education: newEducation })
  }

  const handleProjectChange = (idx: number, field: string, value: string) => {
    const newProjects = [...formData.projects]
    newProjects[idx] = { ...newProjects[idx], [field]: value }
    setFormData({ ...formData, projects: newProjects })
  }

  const templates = [
    {
      id: 1,
      name: "Modern Minimalist",
      category: "Trending",
      demand: "High",
      preview: (
        <div className="p-6 bg-gradient-to-br from-blue-50 to-white text-gray-900 text-sm space-y-4">
          <div className="flex justify-between items-start border-b pb-4">
            <div>
              <h3 className="font-bold text-xl text-blue-600">ALEX JOHNSON</h3>
              <p className="text-gray-600 font-semibold">Senior Software Engineer</p>
            </div>
            <div className="text-right text-xs text-gray-500">
              <p>alex@email.com</p>
              <p>+1 (555) 123-4567</p>
            </div>
          </div>
          <div className="border-l-4 border-blue-600 pl-4">
            <p className="text-xs font-semibold text-blue-600">PROFESSIONAL SUMMARY</p>
            <p className="text-xs text-gray-600 mt-1">
              Results-driven engineer with 8+ years building scalable systems
            </p>
          </div>
        </div>
      ),
    },
    {
      id: 2,
      name: "Professional Classic",
      category: "Trending",
      demand: "High",
      preview: (
        <div className="p-6 bg-white text-gray-900 text-sm space-y-3 border-l-4 border-gray-800">
          <div className="border-b pb-3">
            <h3 className="font-bold text-lg">SARAH WILLIAMS</h3>
            <p className="text-gray-600">Product Manager</p>
            <p className="text-xs text-gray-500">sarah@email.com • +1 (555) 123-4567 • New York, NY</p>
          </div>
          <div>
            <h4 className="font-bold text-xs text-gray-800">PROFESSIONAL SUMMARY</h4>
            <p className="text-xs text-gray-600 mt-1">Strategic product leader with 6+ years driving growth</p>
          </div>
        </div>
      ),
    },
    {
      id: 3,
      name: "Creative Bold",
      category: "Trending",
      demand: "Medium",
      preview: (
        <div className="p-6 bg-gradient-to-br from-violet-600 to-blue-600 text-white text-sm space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg"></div>
            <div>
              <h3 className="font-bold">EMMA DAVIS</h3>
              <p className="text-sm text-white/80">UX/UI Designer</p>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <span className="px-2 py-1 bg-white/20 rounded text-xs font-semibold">Design</span>
            <span className="px-2 py-1 bg-white/20 rounded text-xs font-semibold">Figma</span>
          </div>
        </div>
      ),
    },
    {
      id: 4,
      name: "Executive Premium",
      category: "Professional",
      demand: "High",
      preview: (
        <div className="p-6 bg-gray-900 text-white text-sm space-y-3">
          <div className="border-b border-gray-700 pb-3">
            <h3 className="font-bold text-lg">MICHAEL CHEN</h3>
            <p className="text-gray-300">Chief Technology Officer</p>
          </div>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <p className="font-bold text-gray-400">EXPERTISE</p>
              <p className="text-gray-300">Leadership, Strategy</p>
            </div>
            <div>
              <p className="font-bold text-gray-400">EXPERIENCE</p>
              <p className="text-gray-300">15+ Years</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 5,
      name: "Tech Stack",
      category: "Modern",
      demand: "High",
      preview: (
        <div className="p-6 bg-gray-950 text-green-400 text-sm font-mono space-y-2">
          <p>$ whoami</p>
          <p className="text-white">ALEX DEVELOPER</p>
          <p>$ skills --list</p>
          <p className="text-blue-400">React • Node.js • Python • AWS</p>
          <p>$ experience --years</p>
          <p className="text-yellow-400">6+ years full-stack development</p>
        </div>
      ),
    },
    {
      id: 6,
      name: "Academic Focus",
      category: "Professional",
      demand: "Medium",
      preview: (
        <div className="p-6 bg-white text-gray-900 text-sm space-y-3">
          <div className="text-center border-b pb-3">
            <h3 className="font-bold text-lg">DR. ROBERT SMITH</h3>
            <p className="text-gray-600">Research Scientist</p>
          </div>
          <div>
            <h4 className="font-bold text-xs">EDUCATION</h4>
            <p className="text-xs">Ph.D. Computer Science • MIT • 2020</p>
          </div>
        </div>
      ),
    },
    {
      id: 7,
      name: "Elegant Blue",
      category: "Professional",
      demand: "Medium",
      preview: (
        <div className="p-6 bg-gradient-to-br from-blue-600 to-blue-700 text-white text-sm space-y-3">
          <div>
            <h3 className="font-bold text-lg">JESSICA TAYLOR</h3>
            <p className="text-blue-100">Marketing Manager</p>
          </div>
          <div className="bg-white/10 p-3 rounded">
            <p className="text-xs">Strategic marketing professional with proven track record</p>
          </div>
        </div>
      ),
    },
    {
      id: 8,
      name: "Violet Premium",
      category: "Creative",
      demand: "Medium",
      preview: (
        <div className="p-6 bg-gradient-to-br from-violet-600 to-violet-700 text-white text-sm space-y-3">
          <div>
            <h3 className="font-bold text-lg">DAVID MARTINEZ</h3>
            <p className="text-violet-100">UX/UI Designer</p>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold">SPECIALIZATION</p>
            <p className="text-xs">Digital Design • User Experience • Prototyping</p>
          </div>
        </div>
      ),
    },
    {
      id: 9,
      name: "Clean Minimal",
      category: "Modern",
      demand: "High",
      preview: (
        <div className="p-6 bg-white text-gray-900 text-sm space-y-4 border-l-4 border-blue-600">
          <div>
            <h3 className="font-bold text-lg">ALEX KUMAR</h3>
            <p className="text-gray-600">Full Stack Developer</p>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold text-blue-600">CORE SKILLS</p>
            <p className="text-xs">JavaScript, React, Node.js, MongoDB, AWS</p>
          </div>
        </div>
      ),
    },
    {
      id: 10,
      name: "Professional Plus",
      category: "Professional",
      demand: "High",
      preview: (
        <div className="p-6 bg-white text-gray-900 text-sm space-y-3">
          <div className="flex justify-between">
            <div>
              <h3 className="font-bold text-lg">RACHEL GREEN</h3>
              <p className="text-gray-600">Business Analyst</p>
            </div>
            <div className="text-right text-xs text-gray-500">
              <p>rachel@email.com</p>
              <p>+1 555 123 4567</p>
            </div>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-xs">Analytical professional with expertise in data-driven solutions</p>
          </div>
        </div>
      ),
    },
  ]

  if (!user) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (selectedTemplate) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-white">
        {/* Header */}
        <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/templates" onClick={() => setSelectedTemplate(null)} className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-violet-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">ATS</span>
              </div>
              <span className="text-lg font-bold text-gray-900">Resume Builder</span>
            </Link>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">{user.name}</span>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
            <h1 className="text-4xl font-bold mb-2">Create Your Resume</h1>
            <p className="text-gray-600">Fill in your information to generate a professional ATS-optimized resume</p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Personal Information */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Full Name</Label>
                      <Input
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <Label>Email</Label>
                      <Input
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <Label>Phone</Label>
                      <Input
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 234 567 8900"
                      />
                    </div>
                    <div>
                      <Label>Location</Label>
                      <Input
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder="New York, NY"
                      />
                    </div>
                  </div>
                  <div>
                    <Label>Professional Summary</Label>
                    <Textarea
                      value={formData.summary}
                      onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                      placeholder="Brief overview of your professional background..."
                      rows={4}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Experience */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle>Work Experience</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {formData.experience.map((exp, idx) => (
                    <div key={idx} className="space-y-3 p-4 bg-gray-50 rounded-lg">
                      <div className="grid md:grid-cols-2 gap-4">
                        <Input
                          placeholder="Company Name"
                          value={exp.company}
                          onChange={(e) => handleExperienceChange(idx, "company", e.target.value)}
                        />
                        <Input
                          placeholder="Job Title"
                          value={exp.position}
                          onChange={(e) => handleExperienceChange(idx, "position", e.target.value)}
                        />
                      </div>
                      <Input
                        placeholder="Duration (e.g., 2020-2023)"
                        value={exp.duration}
                        onChange={(e) => handleExperienceChange(idx, "duration", e.target.value)}
                      />
                      <Textarea
                        placeholder="Job description and achievements..."
                        value={exp.description}
                        onChange={(e) => handleExperienceChange(idx, "description", e.target.value)}
                        rows={3}
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Education */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle>Education</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {formData.education.map((edu, idx) => (
                    <div key={idx} className="space-y-3 p-4 bg-gray-50 rounded-lg">
                      <div className="grid md:grid-cols-2 gap-4">
                        <Input
                          placeholder="School/University"
                          value={edu.school}
                          onChange={(e) => handleEducationChange(idx, "school", e.target.value)}
                        />
                        <Input
                          placeholder="Degree"
                          value={edu.degree}
                          onChange={(e) => handleEducationChange(idx, "degree", e.target.value)}
                        />
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <Input
                          placeholder="Field of Study"
                          value={edu.field}
                          onChange={(e) => handleEducationChange(idx, "field", e.target.value)}
                        />
                        <Input
                          placeholder="Graduation Year"
                          value={edu.year}
                          onChange={(e) => handleEducationChange(idx, "year", e.target.value)}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Projects */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle>Projects</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {formData.projects.map((project, idx) => (
                    <div key={idx} className="space-y-3 p-4 bg-gray-50 rounded-lg">
                      <Input
                        placeholder="Project Name"
                        value={project.name}
                        onChange={(e) => handleProjectChange(idx, "name", e.target.value)}
                      />
                      <Textarea
                        placeholder="Project description..."
                        value={project.description}
                        onChange={(e) => handleProjectChange(idx, "description", e.target.value)}
                        rows={2}
                      />
                      <Input
                        placeholder="Technologies used"
                        value={project.technologies}
                        onChange={(e) => handleProjectChange(idx, "technologies", e.target.value)}
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Skills */}
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle>Skills</CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={formData.skills}
                    onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                    placeholder="List your skills separated by commas..."
                    rows={4}
                  />
                </CardContent>
              </Card>

              <Button className="w-full bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 py-6 text-lg">
                Download Resume as PDF
              </Button>
            </div>

            {/* Preview */}
            <div className="lg:col-span-1">
              <Card className="shadow-xl border-0 sticky top-24">
                <CardHeader>
                  <CardTitle>Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-white border border-gray-200 rounded-lg p-6 text-sm space-y-3 h-96 overflow-y-auto">
                    {templates.find((t) => t.id === selectedTemplate)?.preview}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        <AIChatBox />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-violet-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">ATS</span>
            </div>
            <span className="text-lg font-bold text-gray-900">Resume Templates</span>
          </Link>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">{user.name}</span>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <h1 className="text-4xl font-bold mb-2 text-gray-900">Professional Resume Templates</h1>
          <p className="text-gray-600">
            Choose a template and fill in your details to create your ATS-optimized resume
          </p>
        </motion.div>

        {/* Templates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template, i) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-blue-400 hover:shadow-lg transition-all">
                {/* Template Preview */}
                <div className="h-64 overflow-hidden bg-gray-50 border-b border-gray-200 group-hover:scale-105 transition-transform duration-300">
                  {template.preview}
                </div>

                {/* Template Info */}
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 mb-1">{template.name}</h3>
                  <p className="text-xs text-gray-500 mb-4">{template.category}</p>
                  <Button
                    onClick={() => setSelectedTemplate(template.id)}
                    className="w-full bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white"
                  >
                    Use Template
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AIChatBox />
    </div>
  )
}
