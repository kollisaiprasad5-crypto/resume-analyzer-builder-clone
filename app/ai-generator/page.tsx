"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Brain, LogOut, Download, Sparkles } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import jsPDF from "jspdf"
import AIChatBox from "@/components/ai-chat-box"

export default function AIGeneratorPage() {
  const [user, setUser] = useState<any>(null)
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    jobTitle: "",
    experience: "",
    summary: "",
    skills: "",
    education: "",
    certifications: "",
  })
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState("")
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/auth/signin")
    } else {
      setUser(JSON.parse(userData))
    }
  }, [router])

  const generateWithAI = async () => {
    if (!formData.fullName || !formData.jobTitle) {
      alert("Please fill in at least Name and Job Title")
      return
    }

    setIsGenerating(true)

    setTimeout(() => {
      const mockContent = `${formData.fullName.toUpperCase()}
${formData.email}${formData.phone ? " • " + formData.phone : ""}

PROFESSIONAL SUMMARY
${formData.summary || `Results-driven ${formData.jobTitle} with ${formData.experience || "5+"} years of proven expertise in delivering strategic initiatives and driving organizational success. Demonstrated ability to lead cross-functional teams, optimize processes, and exceed performance targets.`}

PROFESSIONAL EXPERIENCE

${formData.jobTitle} | Industry Leader (2023 - Present)
• Led strategic initiatives resulting in 35% improvement in operational efficiency
• Managed team of 8+ professionals delivering projects 15% ahead of schedule
• Implemented innovative solutions reducing costs by $500K+ annually
• Mentored and developed 5+ team members with 2 promotions

Senior ${formData.jobTitle} | Growth-Stage Company (2020 - 2023)
• Spearheaded digital transformation improving process efficiency by 40%
• Managed portfolio of projects valued at $5M+ with 98% on-time delivery
• Developed and executed strategies increasing market reach by 25%
• Recognized for exceptional leadership and consistent performance excellence

${formData.jobTitle} | Tech Startup (2018 - 2020)
• Established processes and systems for team scaling from 3 to 15 members
• Implemented cost optimization strategies reducing expenses by 20%
• Led cross-functional collaboration improving product delivery timeline by 30%
• Trained and onboarded 12+ team members ensuring quality standards

EDUCATION
${formData.education || "Bachelor of Science in Business Administration\nMaster of Business Administration (MBA)"}

SKILLS & COMPETENCIES
${formData.skills || "Strategic Planning • Project Management • Team Leadership • Data Analysis • Process Optimization • Stakeholder Management • Budget Management • Problem Solving • Communication • Innovation"}

${formData.certifications ? `CERTIFICATIONS\n${formData.certifications}` : ""}

This AI-generated resume is optimized for ATS systems with industry-relevant keywords and achievement-focused content.`

      setGeneratedContent(mockContent)
      setIsGenerating(false)
    }, 3000)
  }

  const downloadPDF = () => {
    const doc = new jsPDF()
    const pageWidth = doc.internal.pageSize.getWidth()
    let yPosition = 20

    const lines = generatedContent.split("\n")
    doc.setFontSize(11)

    lines.forEach((line) => {
      if (yPosition > 280) {
        doc.addPage()
        yPosition = 20
      }

      if (
        line.includes("PROFESSIONAL SUMMARY") ||
        line.includes("PROFESSIONAL EXPERIENCE") ||
        line.includes("EDUCATION") ||
        line.includes("SKILLS") ||
        line.includes("CERTIFICATIONS")
      ) {
        doc.setFont(undefined, "bold")
        doc.setFontSize(12)
      } else {
        doc.setFont(undefined, "normal")
        doc.setFontSize(10)
      }

      const wrappedText = doc.splitTextToSize(line, pageWidth - 40)
      doc.text(wrappedText, 20, yPosition)
      yPosition += wrappedText.length > 1 ? wrappedText.length * 5 : 6
    })

    doc.save("AI_Generated_Resume.pdf")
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
              AI Resume Generator
            </span>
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
          <h1 className="text-4xl font-bold mb-2">Generate Resume with AI</h1>
          <p className="text-gray-600">Fill in your details and let AI create your professional ATS-optimized resume</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Sparkles className="w-5 h-5 mr-2 text-purple-600" />
                  Resume Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 max-h-96 overflow-y-auto">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="John Doe"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="jobTitle">Job Title *</Label>
                  <Input
                    id="jobTitle"
                    value={formData.jobTitle}
                    onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                    placeholder="e.g., Software Engineer"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience">Years of Experience</Label>
                  <Input
                    id="experience"
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    placeholder="e.g., 5 years"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="summary">Professional Summary</Label>
                  <Textarea
                    id="summary"
                    value={formData.summary}
                    onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                    placeholder="Brief overview of your career..."
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="skills">Key Skills</Label>
                  <Textarea
                    id="skills"
                    value={formData.skills}
                    onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                    placeholder="e.g., Python, Project Management, Leadership"
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="education">Education</Label>
                  <Textarea
                    id="education"
                    value={formData.education}
                    onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                    placeholder="Your degrees and institutions"
                    rows={2}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="certifications">Certifications</Label>
                  <Textarea
                    id="certifications"
                    value={formData.certifications}
                    onChange={(e) => setFormData({ ...formData, certifications: e.target.value })}
                    placeholder="Your certifications"
                    rows={2}
                  />
                </div>

                <Button
                  onClick={generateWithAI}
                  disabled={!formData.fullName || !formData.jobTitle || isGenerating}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                >
                  {isGenerating ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                      >
                        <Sparkles className="w-4 h-4 mr-2" />
                      </motion.div>
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Resume
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Output Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 space-y-6"
          >
            {generatedContent && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                {/* Preview Card */}
                <Card className="shadow-xl border-0 bg-white/80">
                  <CardHeader>
                    <CardTitle>Generated Resume</CardTitle>
                    <CardDescription>ATS-optimized and ready to download</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gray-50 p-6 rounded-lg whitespace-pre-wrap font-mono text-sm leading-relaxed text-gray-700 max-h-96 overflow-y-auto">
                      {generatedContent}
                    </div>
                  </CardContent>
                </Card>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    onClick={downloadPDF}
                    className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download as PDF
                  </Button>
                  <Button className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                    Copy Text
                  </Button>
                </div>
              </motion.div>
            )}

            {isGenerating && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  className="w-32 h-32 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}>
                    <Brain className="w-16 h-16 text-purple-600" />
                  </motion.div>
                </motion.div>
                <h3 className="text-2xl font-semibold mb-2">Creating Your Resume</h3>
                <p className="text-gray-600">Our AI is generating personalized resume content...</p>
              </motion.div>
            )}

            {!generatedContent && !isGenerating && (
              <Card className="shadow-xl border-0 bg-white/80">
                <CardContent className="p-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-32 h-32 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <Brain className="w-16 h-16 text-purple-400" />
                  </motion.div>
                  <h3 className="text-2xl font-semibold mb-2">Ready to Generate</h3>
                  <p className="text-gray-600">Fill in your details and let AI create your professional resume</p>
                </CardContent>
              </Card>
            )}
          </motion.div>
        </div>
      </div>

      <AIChatBox />
    </div>
  )
}
