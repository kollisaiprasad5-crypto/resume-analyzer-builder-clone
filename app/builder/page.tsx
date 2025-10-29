"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Brain, LogOut, Download, Plus, X } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import jsPDF from "jspdf"

interface ResumeData {
  personalInfo: {
    fullName: string
    email: string
    phone: string
    location: string
    summary: string
  }
  experience: Array<{
    id: string
    jobTitle: string
    company: string
    startDate: string
    endDate: string
    currentlyWorking: boolean
    description: string
  }>
  education: Array<{
    id: string
    degree: string
    field: string
    school: string
    graduationDate: string
  }>
  skills: Array<{
    id: string
    skill: string
  }>
}

export default function BuilderPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const templateId = searchParams.get("template") || "1"

  const [user, setUser] = useState<any>(null)
  const [resume, setResume] = useState<ResumeData>({
    personalInfo: {
      fullName: "",
      email: "",
      phone: "",
      location: "",
      summary: "",
    },
    experience: [],
    education: [],
    skills: [],
  })

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/auth/signin")
    } else {
      setUser(JSON.parse(userData))
    }
  }, [router])

  const updatePersonalInfo = (field: string, value: string) => {
    setResume({
      ...resume,
      personalInfo: {
        ...resume.personalInfo,
        [field]: value,
      },
    })
  }

  const addExperience = () => {
    setResume({
      ...resume,
      experience: [
        ...resume.experience,
        {
          id: Date.now().toString(),
          jobTitle: "",
          company: "",
          startDate: "",
          endDate: "",
          currentlyWorking: false,
          description: "",
        },
      ],
    })
  }

  const updateExperience = (id: string, field: string, value: any) => {
    setResume({
      ...resume,
      experience: resume.experience.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp)),
    })
  }

  const deleteExperience = (id: string) => {
    setResume({
      ...resume,
      experience: resume.experience.filter((exp) => exp.id !== id),
    })
  }

  const addEducation = () => {
    setResume({
      ...resume,
      education: [
        ...resume.education,
        {
          id: Date.now().toString(),
          degree: "",
          field: "",
          school: "",
          graduationDate: "",
        },
      ],
    })
  }

  const updateEducation = (id: string, field: string, value: string) => {
    setResume({
      ...resume,
      education: resume.education.map((edu) => (edu.id === id ? { ...edu, [field]: value } : edu)),
    })
  }

  const deleteEducation = (id: string) => {
    setResume({
      ...resume,
      education: resume.education.filter((edu) => edu.id !== id),
    })
  }

  const addSkill = () => {
    setResume({
      ...resume,
      skills: [
        ...resume.skills,
        {
          id: Date.now().toString(),
          skill: "",
        },
      ],
    })
  }

  const updateSkill = (id: string, value: string) => {
    setResume({
      ...resume,
      skills: resume.skills.map((skill) => (skill.id === id ? { ...skill, skill: value } : skill)),
    })
  }

  const deleteSkill = (id: string) => {
    setResume({
      ...resume,
      skills: resume.skills.filter((skill) => skill.id !== id),
    })
  }

  const generatePDF = () => {
    try {
      const doc = new jsPDF()
      const pageWidth = doc.internal.pageSize.getWidth()
      const pageHeight = doc.internal.pageSize.getHeight()
      let yPosition = 20

      doc.setFont("helvetica")

      // Header
      doc.setFontSize(18)
      doc.setTextColor(30, 58, 138)
      doc.text(resume.personalInfo.fullName || "Resume", pageWidth / 2, yPosition, { align: "center" })
      yPosition += 8

      // Contact Info
      doc.setFontSize(10)
      doc.setTextColor(100, 100, 100)
      const contactInfo = [resume.personalInfo.email, resume.personalInfo.phone, resume.personalInfo.location]
        .filter(Boolean)
        .join(" | ")
      doc.text(contactInfo, pageWidth / 2, yPosition, { align: "center" })
      yPosition += 10

      // Summary
      if (resume.personalInfo.summary) {
        doc.setFontSize(11)
        doc.setTextColor(30, 58, 138)
        doc.text("PROFESSIONAL SUMMARY", 20, yPosition)
        yPosition += 6
        doc.setFontSize(10)
        doc.setTextColor(0, 0, 0)
        const summaryLines = doc.splitTextToSize(resume.personalInfo.summary, pageWidth - 40)
        doc.text(summaryLines, 20, yPosition)
        yPosition += summaryLines.length * 5 + 5
      }

      // Experience
      if (resume.experience.length > 0) {
        if (yPosition > pageHeight - 30) {
          doc.addPage()
          yPosition = 20
        }

        doc.setFontSize(11)
        doc.setTextColor(30, 58, 138)
        doc.text("PROFESSIONAL EXPERIENCE", 20, yPosition)
        yPosition += 6

        resume.experience.forEach((exp) => {
          if (yPosition > pageHeight - 20) {
            doc.addPage()
            yPosition = 20
          }

          doc.setFontSize(10)
          doc.setTextColor(0, 0, 0)
          doc.setFont(undefined, "bold")
          doc.text(`${exp.jobTitle} at ${exp.company}`, 20, yPosition)
          yPosition += 5

          doc.setFont(undefined, "normal")
          doc.setFontSize(9)
          doc.text(`${exp.startDate} - ${exp.currentlyWorking ? "Present" : exp.endDate}`, 20, yPosition)
          yPosition += 4

          const descLines = doc.splitTextToSize(exp.description || "", pageWidth - 40)
          doc.text(descLines, 20, yPosition)
          yPosition += descLines.length * 4 + 3
        })

        yPosition += 3
      }

      // Education
      if (resume.education.length > 0) {
        if (yPosition > pageHeight - 30) {
          doc.addPage()
          yPosition = 20
        }

        doc.setFontSize(11)
        doc.setTextColor(30, 58, 138)
        doc.text("EDUCATION", 20, yPosition)
        yPosition += 6

        resume.education.forEach((edu) => {
          if (yPosition > pageHeight - 20) {
            doc.addPage()
            yPosition = 20
          }

          doc.setFontSize(10)
          doc.setTextColor(0, 0, 0)
          doc.setFont(undefined, "bold")
          doc.text(`${edu.degree} in ${edu.field}`, 20, yPosition)
          yPosition += 5

          doc.setFont(undefined, "normal")
          doc.setFontSize(9)
          doc.text(`${edu.school} - ${edu.graduationDate}`, 20, yPosition)
          yPosition += 5
        })

        yPosition += 3
      }

      // Skills
      if (resume.skills.length > 0) {
        if (yPosition > pageHeight - 30) {
          doc.addPage()
          yPosition = 20
        }

        doc.setFontSize(11)
        doc.setTextColor(30, 58, 138)
        doc.text("SKILLS", 20, yPosition)
        yPosition += 6

        doc.setFontSize(10)
        doc.setTextColor(0, 0, 0)
        const skillsText = resume.skills
          .map((s) => s.skill)
          .filter(Boolean)
          .join(", ")
        const skillsLines = doc.splitTextToSize(skillsText, pageWidth - 40)
        doc.text(skillsLines, 20, yPosition)
      }

      const fileName = resume.personalInfo.fullName?.trim() || "Resume"
      doc.save(`${fileName}.pdf`)
    } catch (error) {
      console.error("Error generating PDF:", error)
      alert("Error generating PDF. Please try again.")
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  if (!user) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      {/* Header */}
      <header className="border-b bg-white/40 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Brain className="w-6 h-6 text-purple-600" />
            <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Resume Builder
            </span>
          </Link>
          <div className="flex items-center space-x-4">
            <Button onClick={generatePDF} className="bg-green-600 hover:bg-green-700">
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="space-y-6">
              {/* Personal Information */}
              <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Full Name *</Label>
                    <Input
                      value={resume.personalInfo.fullName}
                      onChange={(e) => updatePersonalInfo("fullName", e.target.value)}
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Email *</Label>
                      <Input
                        value={resume.personalInfo.email}
                        onChange={(e) => updatePersonalInfo("email", e.target.value)}
                        placeholder="john@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Phone *</Label>
                      <Input
                        value={resume.personalInfo.phone}
                        onChange={(e) => updatePersonalInfo("phone", e.target.value)}
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Location</Label>
                    <Input
                      value={resume.personalInfo.location}
                      onChange={(e) => updatePersonalInfo("location", e.target.value)}
                      placeholder="New York, NY"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Professional Summary</Label>
                    <Textarea
                      value={resume.personalInfo.summary}
                      onChange={(e) => updatePersonalInfo("summary", e.target.value)}
                      placeholder="Brief overview of your professional background and goals..."
                      rows={4}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Experience */}
              <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Professional Experience</CardTitle>
                  <Button size="sm" onClick={addExperience} variant="outline">
                    <Plus className="w-4 h-4" />
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {resume.experience.map((exp, index) => (
                    <motion.div
                      key={exp.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-purple-50 rounded-lg space-y-3 relative"
                    >
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => deleteExperience(exp.id)}
                        className="absolute top-2 right-2"
                      >
                        <X className="w-4 h-4" />
                      </Button>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-xs">Job Title *</Label>
                          <Input
                            value={exp.jobTitle}
                            onChange={(e) => updateExperience(exp.id, "jobTitle", e.target.value)}
                            placeholder="Software Engineer"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs">Company *</Label>
                          <Input
                            value={exp.company}
                            onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                            placeholder="Tech Corp"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-xs">Start Date *</Label>
                          <Input
                            type="month"
                            value={exp.startDate}
                            onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs">End Date</Label>
                          <Input
                            type="month"
                            value={exp.endDate}
                            onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)}
                            disabled={exp.currentlyWorking}
                          />
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id={`current-${exp.id}`}
                          checked={exp.currentlyWorking}
                          onChange={(e) => updateExperience(exp.id, "currentlyWorking", e.target.checked)}
                        />
                        <Label htmlFor={`current-${exp.id}`} className="text-xs cursor-pointer">
                          Currently Working Here
                        </Label>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-xs">Description/Achievements</Label>
                        <Textarea
                          value={exp.description}
                          onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                          placeholder="• Achieved 30% performance improvement
• Led team of 5 developers
• Implemented new CI/CD pipeline"
                          rows={3}
                        />
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>

              {/* Education */}
              <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Education</CardTitle>
                  <Button size="sm" onClick={addEducation} variant="outline">
                    <Plus className="w-4 h-4" />
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {resume.education.map((edu) => (
                    <motion.div
                      key={edu.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-blue-50 rounded-lg space-y-3 relative"
                    >
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => deleteEducation(edu.id)}
                        className="absolute top-2 right-2"
                      >
                        <X className="w-4 h-4" />
                      </Button>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-xs">Degree *</Label>
                          <Input
                            value={edu.degree}
                            onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                            placeholder="Bachelor of Science"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs">Field of Study *</Label>
                          <Input
                            value={edu.field}
                            onChange={(e) => updateEducation(edu.id, "field", e.target.value)}
                            placeholder="Computer Science"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-xs">School/University *</Label>
                          <Input
                            value={edu.school}
                            onChange={(e) => updateEducation(edu.id, "school", e.target.value)}
                            placeholder="University Name"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs">Graduation Date</Label>
                          <Input
                            type="month"
                            value={edu.graduationDate}
                            onChange={(e) => updateEducation(edu.id, "graduationDate", e.target.value)}
                          />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>

              {/* Skills */}
              <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Skills</CardTitle>
                  <Button size="sm" onClick={addSkill} variant="outline">
                    <Plus className="w-4 h-4" />
                  </Button>
                </CardHeader>
                <CardContent className="space-y-2">
                  {resume.skills.map((skill) => (
                    <motion.div
                      key={skill.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-2"
                    >
                      <Input
                        value={skill.skill}
                        onChange={(e) => updateSkill(skill.id, e.target.value)}
                        placeholder="e.g., Python, Project Management"
                      />
                      <Button size="sm" variant="ghost" onClick={() => deleteSkill(skill.id)}>
                        <X className="w-4 h-4" />
                      </Button>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </motion.div>

          {/* Preview Section */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="sticky top-24 h-fit">
            <Card className="shadow-xl border-0 bg-white overflow-hidden">
              <CardHeader>
                <CardTitle>Preview</CardTitle>
              </CardHeader>
              <CardContent className="max-h-96 overflow-y-auto">
                {/* Template 1: Professional Classic */}
                {templateId === "1" && (
                  <div className="space-y-4 text-sm">
                    <div className="border-b-2 border-blue-600 pb-4">
                      <h1 className="text-2xl font-bold text-center">{resume.personalInfo.fullName || "Your Name"}</h1>
                      <p className="text-center text-gray-600 text-xs">
                        {[resume.personalInfo.email, resume.personalInfo.phone, resume.personalInfo.location]
                          .filter(Boolean)
                          .join(" | ")}
                      </p>
                    </div>

                    {resume.personalInfo.summary && (
                      <div>
                        <h2 className="font-bold text-blue-600 mb-2">PROFESSIONAL SUMMARY</h2>
                        <p className="text-gray-700 text-xs leading-relaxed">{resume.personalInfo.summary}</p>
                      </div>
                    )}

                    {resume.experience.length > 0 && (
                      <div>
                        <h2 className="font-bold text-blue-600 mb-2">EXPERIENCE</h2>
                        {resume.experience.map((exp) => (
                          <div key={exp.id} className="mb-3 pb-2 border-b">
                            <div className="font-semibold">{exp.jobTitle}</div>
                            <div className="text-gray-600 text-xs">{exp.company}</div>
                            <div className="text-gray-600 text-xs">
                              {exp.startDate} - {exp.currentlyWorking ? "Present" : exp.endDate}
                            </div>
                            {exp.description && (
                              <p className="text-gray-700 text-xs mt-1 whitespace-pre-wrap">{exp.description}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {resume.education.length > 0 && (
                      <div>
                        <h2 className="font-bold text-blue-600 mb-2">EDUCATION</h2>
                        {resume.education.map((edu) => (
                          <div key={edu.id} className="mb-2">
                            <div className="font-semibold">
                              {edu.degree} in {edu.field}
                            </div>
                            <div className="text-gray-600 text-xs">{edu.school}</div>
                            {edu.graduationDate && <div className="text-gray-600 text-xs">{edu.graduationDate}</div>}
                          </div>
                        ))}
                      </div>
                    )}

                    {resume.skills.length > 0 && (
                      <div>
                        <h2 className="font-bold text-blue-600 mb-2">SKILLS</h2>
                        <div className="text-gray-700 text-xs">
                          {resume.skills
                            .map((s) => s.skill)
                            .filter(Boolean)
                            .join(" • ")}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Template 2: Modern Minimalist */}
                {templateId === "2" && (
                  <div className="space-y-4 text-sm font-light">
                    <div>
                      <h1 className="text-xl font-bold uppercase tracking-widest text-purple-600">
                        {resume.personalInfo.fullName || "Your Name"}
                      </h1>
                      <p className="text-gray-500 text-xs mt-1">
                        {[resume.personalInfo.email, resume.personalInfo.phone, resume.personalInfo.location]
                          .filter(Boolean)
                          .join(" — ")}
                      </p>
                    </div>

                    {resume.personalInfo.summary && (
                      <div className="text-xs text-gray-700 leading-relaxed">{resume.personalInfo.summary}</div>
                    )}

                    {resume.experience.length > 0 && (
                      <div>
                        <h2 className="text-xs font-bold uppercase tracking-widest text-purple-600 mb-2">Experience</h2>
                        {resume.experience.map((exp) => (
                          <div key={exp.id} className="mb-3">
                            <div className="flex justify-between items-start">
                              <div>
                                <div className="font-semibold text-xs">{exp.jobTitle}</div>
                                <div className="text-gray-600 text-xs">{exp.company}</div>
                              </div>
                              <div className="text-gray-600 text-xs whitespace-nowrap">
                                {exp.startDate} - {exp.currentlyWorking ? "Present" : exp.endDate}
                              </div>
                            </div>
                            {exp.description && (
                              <p className="text-gray-700 text-xs mt-1 whitespace-pre-wrap">{exp.description}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {resume.education.length > 0 && (
                      <div>
                        <h2 className="text-xs font-bold uppercase tracking-widest text-purple-600 mb-2">Education</h2>
                        {resume.education.map((edu) => (
                          <div key={edu.id} className="mb-2">
                            <div className="flex justify-between">
                              <div>
                                <div className="font-semibold text-xs">
                                  {edu.degree} in {edu.field}
                                </div>
                                <div className="text-gray-600 text-xs">{edu.school}</div>
                              </div>
                              {edu.graduationDate && <div className="text-gray-600 text-xs">{edu.graduationDate}</div>}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {resume.skills.length > 0 && (
                      <div>
                        <h2 className="text-xs font-bold uppercase tracking-widest text-purple-600 mb-2">Skills</h2>
                        <div className="text-gray-700 text-xs leading-relaxed">
                          {resume.skills
                            .map((s) => s.skill)
                            .filter(Boolean)
                            .join(", ")}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Template 3: Executive Bold */}
                {templateId === "3" && (
                  <div className="space-y-4 text-sm bg-gradient-to-b from-slate-800 to-slate-700 text-white p-4 rounded">
                    <div className="border-b border-gray-400 pb-3">
                      <h1 className="text-2xl font-bold">{resume.personalInfo.fullName || "Your Name"}</h1>
                      <p className="text-sm text-gray-300">
                        {[resume.personalInfo.email, resume.personalInfo.phone, resume.personalInfo.location]
                          .filter(Boolean)
                          .join(" | ")}
                      </p>
                    </div>

                    {resume.personalInfo.summary && (
                      <div className="bg-slate-900 p-3 rounded text-xs leading-relaxed">
                        {resume.personalInfo.summary}
                      </div>
                    )}

                    {resume.experience.length > 0 && (
                      <div>
                        <h2 className="text-lg font-bold mb-2 text-yellow-400">PROFESSIONAL EXPERIENCE</h2>
                        {resume.experience.map((exp) => (
                          <div key={exp.id} className="mb-3 pb-2 border-b border-gray-600">
                            <div className="font-bold text-sm">{exp.jobTitle}</div>
                            <div className="text-gray-300 text-xs">{exp.company}</div>
                            <div className="text-gray-400 text-xs">
                              {exp.startDate} - {exp.currentlyWorking ? "Present" : exp.endDate}
                            </div>
                            {exp.description && (
                              <p className="text-gray-200 text-xs mt-1 whitespace-pre-wrap">{exp.description}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {resume.education.length > 0 && (
                      <div>
                        <h2 className="text-lg font-bold mb-2 text-yellow-400">EDUCATION</h2>
                        {resume.education.map((edu) => (
                          <div key={edu.id} className="mb-2">
                            <div className="font-bold text-sm">
                              {edu.degree} in {edu.field}
                            </div>
                            <div className="text-gray-300 text-xs">{edu.school}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {resume.skills.length > 0 && (
                      <div>
                        <h2 className="text-lg font-bold mb-2 text-yellow-400">SKILLS</h2>
                        <div className="text-gray-200 text-xs">
                          {resume.skills
                            .map((s) => s.skill)
                            .filter(Boolean)
                            .join(", ")}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Template 4: Creative Color */}
                {templateId === "4" && (
                  <div className="space-y-4 text-sm">
                    <div className="bg-gradient-to-r from-pink-500 to-rose-500 text-white p-4 rounded">
                      <h1 className="text-2xl font-black">{resume.personalInfo.fullName || "Your Name"}</h1>
                      <p className="text-sm mt-1">
                        {[resume.personalInfo.email, resume.personalInfo.phone, resume.personalInfo.location]
                          .filter(Boolean)
                          .join(" • ")}
                      </p>
                    </div>

                    {resume.personalInfo.summary && (
                      <div className="bg-pink-50 p-3 rounded text-xs border-l-4 border-pink-500">
                        {resume.personalInfo.summary}
                      </div>
                    )}

                    {resume.experience.length > 0 && (
                      <div>
                        <h2 className="font-black text-pink-600 mb-2">▸ EXPERIENCE</h2>
                        {resume.experience.map((exp) => (
                          <div key={exp.id} className="mb-3 pb-2 border-l-2 border-pink-300 pl-3">
                            <div className="font-bold text-pink-700">{exp.jobTitle}</div>
                            <div className="text-gray-600 text-xs">{exp.company}</div>
                            <div className="text-gray-500 text-xs">
                              {exp.startDate} - {exp.currentlyWorking ? "Present" : exp.endDate}
                            </div>
                            {exp.description && (
                              <p className="text-gray-700 text-xs mt-1 whitespace-pre-wrap">{exp.description}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {resume.education.length > 0 && (
                      <div>
                        <h2 className="font-black text-pink-600 mb-2">▸ EDUCATION</h2>
                        {resume.education.map((edu) => (
                          <div key={edu.id} className="mb-2 pb-2 border-l-2 border-pink-300 pl-3">
                            <div className="font-bold text-pink-700">
                              {edu.degree} in {edu.field}
                            </div>
                            <div className="text-gray-600 text-xs">{edu.school}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {resume.skills.length > 0 && (
                      <div>
                        <h2 className="font-black text-pink-600 mb-2">▸ SKILLS</h2>
                        <div className="flex flex-wrap gap-1">
                          {resume.skills
                            .map((s) => s.skill)
                            .filter(Boolean)
                            .map((skill, i) => (
                              <span key={i} className="bg-pink-100 text-pink-700 text-xs px-2 py-1 rounded">
                                {skill}
                              </span>
                            ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Template 5: Academic Focus */}
                {templateId === "5" && (
                  <div className="space-y-3 text-sm">
                    <div className="text-center border-b-2 border-green-600 pb-3">
                      <h1 className="text-2xl font-serif font-bold">{resume.personalInfo.fullName || "Your Name"}</h1>
                      <p className="text-xs text-gray-600 font-serif">
                        {[resume.personalInfo.email, resume.personalInfo.phone, resume.personalInfo.location]
                          .filter(Boolean)
                          .join(" | ")}
                      </p>
                    </div>

                    {resume.personalInfo.summary && (
                      <div className="font-serif text-xs leading-relaxed text-justify">
                        <h2 className="font-bold text-green-700 mb-2">PROFESSIONAL SUMMARY</h2>
                        <p>{resume.personalInfo.summary}</p>
                      </div>
                    )}

                    {resume.experience.length > 0 && (
                      <div className="font-serif text-xs">
                        <h2 className="font-bold text-green-700 mb-2">PROFESSIONAL EXPERIENCE</h2>
                        {resume.experience.map((exp) => (
                          <div key={exp.id} className="mb-2">
                            <div className="font-bold">{exp.jobTitle}</div>
                            <div className="italic">{exp.company}</div>
                            <div className="text-gray-600">
                              {exp.startDate} - {exp.currentlyWorking ? "Present" : exp.endDate}
                            </div>
                            {exp.description && (
                              <p className="text-justify mt-1 whitespace-pre-wrap leading-tight">{exp.description}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {resume.education.length > 0 && (
                      <div className="font-serif text-xs">
                        <h2 className="font-bold text-green-700 mb-2">EDUCATION</h2>
                        {resume.education.map((edu) => (
                          <div key={edu.id} className="mb-1">
                            <div className="font-bold">
                              {edu.degree} in {edu.field}
                            </div>
                            <div className="italic">{edu.school}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {resume.skills.length > 0 && (
                      <div className="font-serif text-xs">
                        <h2 className="font-bold text-green-700 mb-2">SKILLS</h2>
                        <p className="text-justify">
                          {resume.skills
                            .map((s) => s.skill)
                            .filter(Boolean)
                            .join(", ")}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Template 6: Tech Stack */}
                {templateId === "6" && (
                  <div className="space-y-3 text-sm font-mono bg-gray-900 text-green-400 p-4 rounded">
                    <div className="border-b border-green-400 pb-2">
                      <div className="text-xl font-bold">$ {resume.personalInfo.fullName || "Your Name"}</div>
                      <div className="text-xs text-green-300">
                        ~{" "}
                        {[resume.personalInfo.email, resume.personalInfo.phone, resume.personalInfo.location]
                          .filter(Boolean)
                          .join(" | ")}
                      </div>
                    </div>

                    {resume.personalInfo.summary && (
                      <div>
                        <div className="text-green-300">$ cd /professional_summary</div>
                        <div className="text-xs mt-1 opacity-80">{resume.personalInfo.summary}</div>
                      </div>
                    )}

                    {resume.experience.length > 0 && (
                      <div>
                        <div className="text-green-300">$ ls -la /experience</div>
                        {resume.experience.map((exp) => (
                          <div key={exp.id} className="text-xs ml-2 mt-1">
                            <div className="text-green-200">
                              ├─ {exp.jobTitle} @{exp.company}
                            </div>
                            <div className="text-green-300 ml-2">
                              └─ {exp.startDate} - {exp.currentlyWorking ? "Present" : exp.endDate}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {resume.education.length > 0 && (
                      <div>
                        <div className="text-green-300">$ cat /education.txt</div>
                        {resume.education.map((edu) => (
                          <div key={edu.id} className="text-xs ml-2 mt-1">
                            {edu.degree} in {edu.field} | {edu.school}
                          </div>
                        ))}
                      </div>
                    )}

                    {resume.skills.length > 0 && (
                      <div>
                        <div className="text-green-300">$ echo $SKILLS</div>
                        <div className="text-xs ml-2">
                          {resume.skills
                            .map((s) => s.skill)
                            .filter(Boolean)
                            .join(" | ")}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
