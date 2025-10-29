"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertCircle, Upload, FileText, Brain, CheckCircle, AlertTriangle, Download, LogOut, Zap } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import AIChatBox from "@/components/ai-chat-box"
import jsPDF from "jspdf"
import { getProfessionData, getAllProfessions } from "@/app/lib/professions"
import { extractTextFromPDF, analyzeResumeContent, calculateATSScore } from "@/app/lib/resume-parser"

export default function AnalyzerPage() {
  const [file, setFile] = useState<File | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<any>(null)
  const [validationError, setValidationError] = useState("")
  const [user, setUser] = useState<any>(null)
  const [isResumeValid, setIsResumeValid] = useState<boolean | null>(null)
  const [selectedProfession, setSelectedProfession] = useState("Software Engineer")
  const fileInputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()
  const [resumeText, setResumeText] = useState<string>("")

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/auth/signin")
    } else {
      setUser(JSON.parse(userData))
    }
  }, [router])

  const validateResumeContent = async (file: File): Promise<boolean> => {
    return new Promise((resolve) => {
      const reader = new FileReader()

      reader.onload = (e: any) => {
        try {
          const text = e.target.result.toLowerCase()

          const resumeKeywords = [
            "experience",
            "education",
            "skills",
            "summary",
            "objective",
            "work history",
            "employment",
            "qualification",
            "professional",
            "contact",
            "phone",
            "email",
          ]

          const keywordCount = resumeKeywords.filter((keyword) => text.includes(keyword)).length

          const sectionIndicators =
            /((professional\s+summary)|(work\s+experience)|(education)|(skills)|(contact\s+information))/i

          const isValid = keywordCount >= 5 || sectionIndicators.test(text)

          resolve(isValid)
        } catch {
          resolve(false)
        }
      }

      reader.onerror = () => resolve(false)
      reader.readAsText(file)
    })
  }

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]
    setValidationError("")
    setIsResumeValid(null)

    if (!selectedFile) return

    if (selectedFile.type !== "application/pdf") {
      setValidationError("❌ Please upload a PDF file only")
      return
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setValidationError("❌ File size exceeds 10MB limit")
      return
    }

    setFile(selectedFile)
  }

  const analyzeResume = async () => {
    if (!file) return

    setIsAnalyzing(true)
    setValidationError("")
    setIsResumeValid(null)

    try {
      const extractedText = await extractTextFromPDF(file)
      setResumeText(extractedText)

      const isValid = await validateResumeContent(file)
      setIsResumeValid(isValid)

      if (!isValid) {
        setValidationError(
          "⚠️ This does not appear to be a valid resume. Please ensure your PDF contains typical resume sections like: Experience, Education, Skills, Summary, or Contact Information.",
        )
        setIsAnalyzing(false)
        return
      }

      const professionData = getProfessionData(selectedProfession)

      const analysis = analyzeResumeContent(extractedText, professionData.skills)
      const atsScore = calculateATSScore(analysis)

      // Generate dynamic results based on actual analysis
      const mockResult = {
        score: atsScore,
        profession: selectedProfession,
        fileName: file.name,
        fileSize: (file.size / 1024).toFixed(2),
        uploadDate: new Date().toLocaleDateString(),
        summary: `Your resume demonstrates ${atsScore >= 85 ? "excellent" : atsScore >= 75 ? "strong" : atsScore >= 65 ? "good" : "fair"} professional structure for a ${selectedProfession}. ATS compatibility score of ${atsScore}/100 indicates your resume is ${atsScore >= 80 ? "well-optimized" : atsScore >= 70 ? "reasonably optimized" : atsScore >= 60 ? "moderately optimized" : "needs significant optimization"} for Applicant Tracking Systems. You have matched ${analysis.skillMatchPercentage}% of required skills.`,
        overallFeedback: [
          analysis.skillMatchPercentage >= 70
            ? "✅ Strong skill alignment with position requirements"
            : "⚠️ Consider adding more required skills to your resume",
          analysis.hasExperience
            ? "✅ Clear professional experience section"
            : "⚠️ Add more details to your experience section",
          analysis.hasEducation ? "✅ Education section is present" : "⚠️ Include your educational background",
          analysis.keywordDensity >= 2
            ? "✅ Good keyword density for ATS"
            : "⚠️ Increase relevant keywords throughout resume",
          analysis.hasCertifications ? "✅ Certifications included" : "⚠️ Add relevant certifications if available",
        ],
        strengths: [
          analysis.skillMatchPercentage >= 70 ? "Strong alignment with required skills" : "Resume structure is clear",
          analysis.hasExperience ? "Clear professional experience section with dates" : "Professional formatting",
          analysis.hasEducation ? "Education section properly formatted" : "Logical document structure",
          analysis.keywordDensity >= 2 ? "Good keyword density for ATS parsing" : "Professional layout",
          analysis.hasCertifications ? "Certifications and credentials included" : "Contact information present",
          analysis.hasProjects ? "Project experience highlighted" : "Consistent formatting throughout",
        ],
        improvements: [
          analysis.skillMatchPercentage < 70
            ? `Add missing skills: ${analysis.missingSkills.slice(0, 3).join(", ")}`
            : "Maintain current skill coverage",
          analysis.keywordDensity < 2 ? "Increase keyword density by 20-30%" : "Continue using industry keywords",
          !analysis.hasProjects
            ? "Add specific project examples with metrics"
            : "Expand project descriptions with results",
          !analysis.hasCertifications ? "Include relevant certifications" : "Add more professional certifications",
          analysis.experienceYears < 3 ? "Build more professional experience" : "Highlight leadership achievements",
          "Quantify all accomplishments with specific metrics",
        ],
        skillsRequired: professionData.skills.map((skill, idx) => ({
          skill,
          level: analysis.foundSkills.includes(skill) ? "Advanced" : idx < 3 ? "Advanced" : "Intermediate",
          importance: idx < 4 ? "High" : "Medium",
          found: analysis.foundSkills.includes(skill),
        })),
        professionRequirements: professionData.requirements,
        educationRequirements: professionData.education,
        certifications: professionData.certifications,
        tools: professionData.tools,
        softSkills: professionData.softSkills,
        keywords: {
          found: analysis.foundSkills,
          missing: analysis.missingSkills,
        },
        sections: analysis.sections,
        atsCompatibility: {
          Formatting: analysis.sections["Contact Info"] || 70,
          Keywords: analysis.keywordDensity * 10,
          Structure:
            Object.values(analysis.sections).reduce((a, b) => a + b, 0) / Object.values(analysis.sections).length,
          Readability: 85,
        },
        recommendations: [
          {
            priority: analysis.skillMatchPercentage < 70 ? "High" : "Medium",
            action: `Add missing skills: ${analysis.missingSkills.slice(0, 3).join(", ")}`,
            impact: `Could improve score by ${Math.round((analysis.missingSkills.length / professionData.skills.length) * 15)}%`,
          },
          {
            priority: analysis.keywordDensity < 2 ? "High" : "Medium",
            action: "Increase industry-specific keywords throughout resume",
            impact: "Could improve score by 8-12%",
          },
          {
            priority: !analysis.hasProjects ? "High" : "Low",
            action: "Add specific project examples with quantified results",
            impact: "Could improve score by 5-8%",
          },
          {
            priority: !analysis.hasCertifications ? "Medium" : "Low",
            action: "Include relevant professional certifications",
            impact: "Could improve score by 3-5%",
          },
          {
            priority: "Low",
            action: "Optimize formatting for maximum readability",
            impact: "Could improve score by 2-3%",
          },
        ],
      }

      setAnalysisResult(mockResult)
      setIsAnalyzing(false)
    } catch (error) {
      console.error("Error analyzing resume:", error)
      setValidationError("❌ Error processing resume. Please try again.")
      setIsAnalyzing(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  const downloadPDFReport = () => {
    if (!analysisResult) return

    try {
      const doc = new jsPDF()
      const pageWidth = doc.internal.pageSize.getWidth()
      const pageHeight = doc.internal.pageSize.getHeight()
      let yPosition = 20

      doc.setFont("helvetica")

      // Title
      doc.setFontSize(20)
      doc.setTextColor(30, 58, 138)
      doc.text("ATS Resume Analysis Report", pageWidth / 2, yPosition, { align: "center" })

      yPosition += 15
      doc.setFontSize(12)
      doc.setTextColor(100, 100, 100)
      doc.text(`Generated: ${new Date().toLocaleDateString()}`, pageWidth / 2, yPosition, { align: "center" })
      yPosition += 8
      doc.text(`Profession: ${analysisResult.profession}`, pageWidth / 2, yPosition, { align: "center" })

      // ATS Score
      yPosition += 20
      doc.setFontSize(16)
      doc.setTextColor(30, 58, 138)
      doc.text(`ATS Score: ${analysisResult.score}/100`, 20, yPosition)

      yPosition += 15
      doc.setFontSize(11)
      doc.setTextColor(0, 0, 0)
      const summaryLines = doc.splitTextToSize(analysisResult.summary, pageWidth - 40)
      doc.text(summaryLines, 20, yPosition)

      yPosition += summaryLines.length * 7 + 10

      // Matched Skills
      doc.setFontSize(14)
      doc.setTextColor(34, 197, 94)
      doc.text("Matched Skills", 20, yPosition)
      yPosition += 10

      doc.setFontSize(10)
      doc.setTextColor(0, 0, 0)
      const matchedSkillsText = analysisResult.keywords.found.join(", ")
      const matchedSkillsLines = doc.splitTextToSize(matchedSkillsText, pageWidth - 40)
      doc.text(matchedSkillsLines, 25, yPosition)
      yPosition += matchedSkillsLines.length * 7 + 10

      // Missing Skills
      doc.setFontSize(14)
      doc.setTextColor(239, 68, 68)
      doc.text("Missing Skills (Add These)", 20, yPosition)
      yPosition += 10

      doc.setFontSize(10)
      doc.setTextColor(0, 0, 0)
      const missingSkillsText = analysisResult.keywords.missing.slice(0, 5).join(", ")
      const missingSkillsLines = doc.splitTextToSize(missingSkillsText, pageWidth - 40)
      doc.text(missingSkillsLines, 25, yPosition)
      yPosition += missingSkillsLines.length * 7 + 10

      // Professional Requirements
      doc.setFontSize(14)
      doc.setTextColor(30, 58, 138)
      doc.text("Professional Requirements", 20, yPosition)
      yPosition += 10

      doc.setFontSize(10)
      doc.setTextColor(0, 0, 0)
      analysisResult.professionRequirements.forEach((req: string) => {
        if (yPosition > pageHeight - 20) {
          doc.addPage()
          yPosition = 20
        }
        const reqLines = doc.splitTextToSize(`• ${req}`, pageWidth - 40)
        doc.text(reqLines, 25, yPosition)
        yPosition += reqLines.length * 5 + 2
      })

      // Education Requirements
      yPosition += 5
      if (yPosition > pageHeight - 30) {
        doc.addPage()
        yPosition = 20
      }

      doc.setFontSize(14)
      doc.setTextColor(30, 58, 138)
      doc.text("Education Requirements", 20, yPosition)
      yPosition += 10

      doc.setFontSize(10)
      doc.setTextColor(0, 0, 0)
      analysisResult.educationRequirements.forEach((edu: string) => {
        if (yPosition > pageHeight - 20) {
          doc.addPage()
          yPosition = 20
        }
        const eduLines = doc.splitTextToSize(`• ${edu}`, pageWidth - 40)
        doc.text(eduLines, 25, yPosition)
        yPosition += eduLines.length * 5 + 2
      })

      // Certifications
      yPosition += 5
      if (yPosition > pageHeight - 30) {
        doc.addPage()
        yPosition = 20
      }

      doc.setFontSize(14)
      doc.setTextColor(30, 58, 138)
      doc.text("Recommended Certifications", 20, yPosition)
      yPosition += 10

      doc.setFontSize(10)
      doc.setTextColor(0, 0, 0)
      analysisResult.certifications.forEach((cert: string) => {
        if (yPosition > pageHeight - 20) {
          doc.addPage()
          yPosition = 20
        }
        const certLines = doc.splitTextToSize(`• ${cert}`, pageWidth - 40)
        doc.text(certLines, 25, yPosition)
        yPosition += certLines.length * 5 + 2
      })

      // Tools & Technologies
      yPosition += 5
      if (yPosition > pageHeight - 30) {
        doc.addPage()
        yPosition = 20
      }

      doc.setFontSize(14)
      doc.setTextColor(30, 58, 138)
      doc.text("Tools & Technologies", 20, yPosition)
      yPosition += 10

      doc.setFontSize(10)
      doc.setTextColor(0, 0, 0)
      const toolsText = analysisResult.tools.join(", ")
      const toolsLines = doc.splitTextToSize(toolsText, pageWidth - 40)
      doc.text(toolsLines, 25, yPosition)

      yPosition += toolsLines.length * 7 + 10

      // Soft Skills
      if (yPosition > pageHeight - 30) {
        doc.addPage()
        yPosition = 20
      }

      doc.setFontSize(14)
      doc.setTextColor(30, 58, 138)
      doc.text("Essential Soft Skills", 20, yPosition)
      yPosition += 10

      doc.setFontSize(10)
      doc.setTextColor(0, 0, 0)
      analysisResult.softSkills.forEach((skill: string) => {
        if (yPosition > pageHeight - 20) {
          doc.addPage()
          yPosition = 20
        }
        const skillLines = doc.splitTextToSize(`• ${skill}`, pageWidth - 40)
        doc.text(skillLines, 25, yPosition)
        yPosition += skillLines.length * 5 + 2
      })

      // Add new page for more details
      doc.addPage()
      yPosition = 20

      // Strengths
      doc.setFontSize(14)
      doc.setTextColor(30, 58, 138)
      doc.text("Resume Strengths", 20, yPosition)
      yPosition += 10

      doc.setFontSize(10)
      doc.setTextColor(0, 0, 0)
      analysisResult.strengths.forEach((strength: string) => {
        if (yPosition > pageHeight - 20) {
          doc.addPage()
          yPosition = 20
        }
        const strengthLines = doc.splitTextToSize(`✓ ${strength}`, pageWidth - 40)
        doc.text(strengthLines, 25, yPosition)
        yPosition += strengthLines.length * 5 + 2
      })

      yPosition += 5

      doc.setFontSize(14)
      doc.setTextColor(30, 58, 138)
      doc.text("Areas for Improvement", 20, yPosition)
      yPosition += 10

      doc.setFontSize(10)
      doc.setTextColor(0, 0, 0)
      analysisResult.improvements.forEach((improvement: string) => {
        if (yPosition > pageHeight - 20) {
          doc.addPage()
          yPosition = 20
        }
        const improvementLines = doc.splitTextToSize(`• ${improvement}`, pageWidth - 40)
        doc.text(improvementLines, 25, yPosition)
        yPosition += improvementLines.length * 5 + 2
      })

      // Recommendations
      doc.addPage()
      yPosition = 20
      doc.setFontSize(14)
      doc.setTextColor(30, 58, 138)
      doc.text("Action Items & Recommendations", 20, yPosition)
      yPosition += 10

      doc.setFontSize(10)
      doc.setTextColor(0, 0, 0)
      analysisResult.recommendations.forEach((rec: any) => {
        if (yPosition > pageHeight - 20) {
          doc.addPage()
          yPosition = 20
        }
        doc.text(`Priority: ${rec.priority}`, 25, yPosition)
        yPosition += 6
        const actionLines = doc.splitTextToSize(`Action: ${rec.action}`, pageWidth - 50)
        doc.text(actionLines, 25, yPosition)
        yPosition += actionLines.length * 6
        doc.text(`Impact: ${rec.impact}`, 25, yPosition)
        yPosition += 10
      })

      doc.save(`ATS_Analysis_${selectedProfession}_${new Date().getTime()}.pdf`)
    } catch (error) {
      console.error("Error generating PDF:", error)
      alert("Error generating PDF report")
    }
  }

  if (!user) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-violet-50 to-blue-50">
      <header className="border-b bg-white/40 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Brain className="w-6 h-6 text-blue-600" />
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
              ATS Analyzer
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
          <h1 className="text-4xl font-bold mb-2">Resume ATS Analyzer</h1>
          <p className="text-gray-600">Upload your resume for instant AI-powered ATS analysis and detailed feedback</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Upload Card */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Upload className="w-5 h-5 mr-2 text-blue-600" />
                  Upload Resume
                </CardTitle>
                <CardDescription>PDF format, Max 10MB</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Select Your Profession</label>
                  <select
                    value={selectedProfession}
                    onChange={(e) => setSelectedProfession(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:border-blue-500 focus:ring-blue-500"
                  >
                    {getAllProfessions().map((prof) => (
                      <option key={prof} value={prof}>
                        {prof}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedProfession && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-blue-50 border border-blue-200 rounded-lg p-4"
                  >
                    <p className="text-sm font-semibold text-blue-900 mb-3">
                      Required Skills for {selectedProfession}:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {getProfessionData(selectedProfession).skills.map((skill, idx) => (
                        <Badge key={idx} className="bg-blue-100 text-blue-800">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </motion.div>
                )}

                <motion.div
                  className="border-2 border-dashed border-blue-300 rounded-xl p-8 text-center hover:border-blue-500 transition-all cursor-pointer group"
                  onClick={() => fileInputRef.current?.click()}
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  >
                    <Upload className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                  </motion.div>
                  <p className="text-sm font-medium text-gray-700">Drag & drop PDF here</p>
                  <p className="text-xs text-gray-500">or click to browse</p>
                </motion.div>

                <input ref={fileInputRef} type="file" accept=".pdf" onChange={handleFileUpload} className="hidden" />

                {validationError && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start space-x-3"
                  >
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-red-700">{validationError}</p>
                  </motion.div>
                )}

                {file && !validationError && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-50 border border-green-200 rounded-lg p-4"
                  >
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="text-sm font-medium text-green-800">{file.name}</p>
                        <p className="text-xs text-green-600">{(file.size / 1024).toFixed(2)} KB</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                <Button
                  onClick={analyzeResume}
                  disabled={!file || isAnalyzing || !!validationError}
                  className="w-full bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700"
                >
                  {isAnalyzing ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                      >
                        <Zap className="w-4 h-4 mr-2" />
                      </motion.div>
                      Analyzing with AI...
                    </>
                  ) : (
                    <>
                      <Brain className="w-4 h-4 mr-2" />
                      Analyze Resume
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Results Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 space-y-6"
          >
            {isAnalyzing && (
              <Card className="shadow-xl border-0 bg-white/80">
                <CardContent className="p-12">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                    className="mb-8"
                  >
                    <div className="w-32 h-32 bg-gradient-to-r from-blue-100 to-violet-100 rounded-full flex items-center justify-center mx-auto">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                      >
                        <Brain className="w-16 h-16 text-blue-600" />
                      </motion.div>
                    </div>
                  </motion.div>
                  <h3 className="text-2xl font-semibold mb-2 text-center">AI is Analyzing Your Resume</h3>
                  <p className="text-gray-600 mb-8 text-center">Validating resume format and structure...</p>
                  <div className="space-y-4 max-w-md mx-auto">
                    {[
                      { label: "Validating resume format", value: 100 },
                      { label: "Parsing resume sections", value: 85 },
                      { label: "Analyzing keywords & ATS compatibility", value: 60 },
                      { label: "Generating detailed feedback", value: 40 },
                    ].map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.2 }}
                      >
                        <div className="flex justify-between text-sm mb-2">
                          <span>{item.label}</span>
                          <span className="font-semibold">{item.value}%</span>
                        </div>
                        <Progress value={item.value} className="h-2" />
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {analysisResult && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                {/* Score Card */}
                <Card className="shadow-xl border-0 bg-gradient-to-br from-white to-blue-50">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>ATS Compatibility Score</CardTitle>
                        <CardDescription>{analysisResult.fileName}</CardDescription>
                      </div>
                      <motion.div whileHover={{ scale: 1.1 }}>
                        <Badge
                          className={`text-2xl px-4 py-2 ${
                            analysisResult.score >= 85
                              ? "bg-green-100 text-green-800"
                              : analysisResult.score >= 70
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-orange-100 text-orange-800"
                          }`}
                        >
                          {analysisResult.score}/100
                        </Badge>
                      </motion.div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 1 }}
                      className="origin-left"
                    >
                      <Progress value={analysisResult.score} className="h-4" />
                    </motion.div>
                    <p className="text-gray-700 leading-relaxed">{analysisResult.summary}</p>

                    {/* Overall Feedback */}
                    <div>
                      <h4 className="font-semibold mb-3">Overall Feedback:</h4>
                      <div className="space-y-2">
                        {analysisResult.overallFeedback.map((feedback: string, i: number) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-start space-x-2 text-sm"
                          >
                            <span>{feedback}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Download Button */}
                    <Button
                      onClick={downloadPDFReport}
                      className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Detailed PDF Report
                    </Button>
                  </CardContent>
                </Card>

                {/* Detailed Analysis */}
                <Card className="shadow-xl border-0 bg-white/80">
                  <CardHeader>
                    <CardTitle>Detailed Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Tabs defaultValue="sections" className="w-full">
                      <TabsList className="grid w-full grid-cols-6 bg-blue-50">
                        <TabsTrigger value="sections">Sections</TabsTrigger>
                        <TabsTrigger value="strengths">Strengths</TabsTrigger>
                        <TabsTrigger value="improvements">Improvements</TabsTrigger>
                        <TabsTrigger value="keywords">Keywords</TabsTrigger>
                        <TabsTrigger value="skills">Skills</TabsTrigger>
                        <TabsTrigger value="recommendations">Actions</TabsTrigger>
                      </TabsList>

                      <TabsContent value="sections" className="space-y-4 mt-6">
                        {Object.entries(analysisResult.sections).map(([section, score]: [string, any], i) => (
                          <motion.div
                            key={section}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                          >
                            <div className="flex justify-between mb-2">
                              <span className="font-medium">{section}</span>
                              <span className="font-bold text-blue-600">{score}%</span>
                            </div>
                            <Progress value={score} className="h-2" />
                          </motion.div>
                        ))}
                      </TabsContent>

                      <TabsContent value="strengths" className="space-y-3 mt-6">
                        {analysisResult.strengths.map((strength: string, i: number) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg"
                          >
                            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-gray-700">{strength}</span>
                          </motion.div>
                        ))}
                      </TabsContent>

                      <TabsContent value="improvements" className="space-y-3 mt-6">
                        {analysisResult.improvements.map((improvement: string, i: number) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-start space-x-3 p-3 bg-orange-50 rounded-lg"
                          >
                            <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-gray-700">{improvement}</span>
                          </motion.div>
                        ))}
                      </TabsContent>

                      <TabsContent value="keywords" className="mt-6 space-y-6">
                        <div>
                          <h4 className="font-semibold mb-3 text-green-700">Found Keywords ✓</h4>
                          <div className="flex flex-wrap gap-2">
                            {analysisResult.keywords.found.map((keyword: string, i: number) => (
                              <motion.div
                                key={i}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: i * 0.05 }}
                              >
                                <Badge className="bg-green-100 text-green-800">{keyword}</Badge>
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-3 text-red-700">Missing Keywords (Add These)</h4>
                          <div className="flex flex-wrap gap-2">
                            {analysisResult.keywords.missing.map((keyword: string, i: number) => (
                              <motion.div
                                key={i}
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: i * 0.05 }}
                              >
                                <Badge variant="outline" className="border-red-300 text-red-700">
                                  +{keyword}
                                </Badge>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="skills" className="mt-6 space-y-4">
                        <div className="space-y-3">
                          {analysisResult.skillsRequired.map((skill: any, i: number) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: i * 0.1 }}
                              className="border border-gray-200 rounded-lg p-4"
                            >
                              <div className="flex items-center justify-between mb-2">
                                <h5 className="font-semibold text-gray-800">{skill.skill}</h5>
                                <Badge variant={skill.importance === "High" ? "destructive" : "secondary"}>
                                  {skill.importance}
                                </Badge>
                              </div>
                              <div className="flex items-center space-x-2">
                                <span className="text-sm text-gray-600">Level: {skill.level}</span>
                                <Progress value={skill.level === "Advanced" ? 90 : 70} className="h-2 flex-1" />
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </TabsContent>

                      <TabsContent value="recommendations" className="mt-6 space-y-3">
                        {analysisResult.recommendations.map((rec: any, i: number) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="border-l-4 border-blue-600 bg-blue-50 p-4 rounded"
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-2">
                                  <Badge variant={rec.priority === "High" ? "destructive" : "secondary"}>
                                    {rec.priority}
                                  </Badge>
                                  <span className="font-semibold">{rec.action}</span>
                                </div>
                                <p className="text-sm text-green-700">💡 {rec.impact}</p>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {!analysisResult && !isAnalyzing && (
              <Card className="shadow-xl border-0 bg-white/80">
                <CardContent className="p-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-32 h-32 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <FileText className="w-16 h-16 text-blue-400" />
                  </motion.div>
                  <h3 className="text-2xl font-semibold mb-2">Ready to Analyze</h3>
                  <p className="text-gray-600">Upload your resume to get instant AI-powered ATS analysis</p>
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
