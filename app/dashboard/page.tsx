"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Upload,
  FileText,
  BarChart3,
  CheckCircle,
  AlertTriangle,
  Download,
  Eye,
  User,
  LogOut,
  Home,
  Zap,
  Target,
  TrendingUp,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"

interface AnalysisResult {
  score: number
  summary: string
  strengths: string[]
  improvements: string[]
  keywords: string[]
  sections: {
    contact: number
    summary: number
    experience: number
    education: number
    skills: number
  }
}

export default function DashboardPage() {
  const [file, setFile] = useState<File | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)
  const [user, setUser] = useState<any>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/auth/signin")
    } else {
      setUser(JSON.parse(userData))
    }
  }, [router])

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0]
    if (selectedFile && (selectedFile.type === "application/pdf" || selectedFile.name.endsWith(".pdf"))) {
      setFile(selectedFile)
    } else {
      alert("Please upload a PDF file")
    }
  }

  const analyzeResume = async () => {
    if (!file) return

    setIsAnalyzing(true)

    setTimeout(() => {
      const mockResult: AnalysisResult = {
        score: Math.floor(Math.random() * 30) + 70,
        summary:
          "Your resume shows strong technical skills and relevant experience. The format is ATS-friendly with clear section headers. Consider adding more quantified achievements and industry-specific keywords to improve your score.",
        strengths: [
          "Clear contact information and professional formatting",
          "Relevant work experience with specific job titles",
          "Technical skills section is well-organized",
          "Education section includes relevant certifications",
        ],
        improvements: [
          "Add more quantified achievements (numbers, percentages, metrics)",
          "Include more industry-specific keywords",
          "Expand the professional summary section",
          "Add action verbs to experience descriptions",
          "Consider adding a projects or achievements section",
        ],
        keywords: [
          "JavaScript",
          "React",
          "Node.js",
          "Python",
          "SQL",
          "AWS",
          "Project Management",
          "Agile",
          "Git",
          "API Development",
        ],
        sections: {
          contact: 95,
          summary: 75,
          experience: 85,
          education: 90,
          skills: 80,
        },
      }
      setAnalysisResult(mockResult)
      setIsAnalyzing(false)
    }, 3000)
  }

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  if (!user) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <header className="border-b bg-white/40 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              ATS Analyzer
            </span>
          </Link>
          <nav className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <Home className="w-4 h-4 mr-2" />
                Home
              </Button>
            </Link>
            <Link href="/resume-builder">
              <Button variant="ghost" size="sm">
                <FileText className="w-4 h-4 mr-2" />
                Builder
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

      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            ATS Resume Analyzer
          </h1>
          <p className="text-gray-600 text-lg">
            Upload your resume and get an instant ATS compatibility score with detailed feedback
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Upload Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-1"
          >
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Upload className="w-5 h-5 mr-2 text-purple-600" />
                  Upload Resume
                </CardTitle>
                <CardDescription>Upload your resume in PDF format for analysis</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <motion.div
                  className="border-2 border-dashed border-purple-300 rounded-lg p-8 text-center hover:border-purple-500 transition-colors cursor-pointer group"
                  onClick={() => fileInputRef.current?.click()}
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  >
                    <Upload className="w-12 h-12 text-purple-400 mx-auto mb-4 group-hover:text-purple-600 transition-colors" />
                  </motion.div>
                  <p className="text-sm text-gray-600 mb-2">Click to upload or drag and drop</p>
                  <p className="text-xs text-gray-500">PDF files only</p>
                </motion.div>
                <input ref={fileInputRef} type="file" accept=".pdf" onChange={handleFileUpload} className="hidden" />

                {file && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-purple-50 border border-purple-200 rounded-lg p-4"
                  >
                    <div className="flex items-center space-x-2">
                      <FileText className="w-5 h-5 text-purple-600" />
                      <span className="text-sm font-medium text-purple-800">{file.name}</span>
                    </div>
                  </motion.div>
                )}

                <Button
                  onClick={analyzeResume}
                  disabled={!file || isAnalyzing}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg"
                >
                  {isAnalyzing ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                      >
                        <Zap className="w-4 h-4 mr-2" />
                      </motion.div>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <BarChart3 className="w-4 h-4 mr-2" />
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
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 space-y-6"
          >
            {isAnalyzing && (
              <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-12 text-center">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                    className="mb-6"
                  >
                    <div className="w-24 h-24 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                      >
                        <Zap className="w-12 h-12 text-purple-600" />
                      </motion.div>
                    </div>
                  </motion.div>
                  <h3 className="text-2xl font-semibold mb-2">Analyzing Your Resume</h3>
                  <p className="text-gray-600 mb-8">Our AI-powered robot is analyzing your resume in real-time...</p>
                  <div className="space-y-3 max-w-md mx-auto">
                    {[
                      { label: "Parsing content", value: 100 },
                      { label: "Analyzing keywords", value: 85 },
                      { label: "Generating insights", value: 60 },
                    ].map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.2 }}
                      >
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">{item.label}</span>
                          <span className="font-semibold text-purple-600">{item.value}%</span>
                        </div>
                        <Progress value={item.value} className="h-2" />
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {analysisResult && !isAnalyzing && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >
                {/* Score Card */}
                <Card className="shadow-xl border-0 bg-gradient-to-br from-white to-purple-50">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center">
                        <Target className="w-6 h-6 mr-2 text-purple-600" />
                        ATS Compatibility Score
                      </span>
                      <motion.div whileHover={{ scale: 1.1 }}>
                        <Badge
                          className={`text-2xl px-4 py-2 ${
                            analysisResult.score >= 90
                              ? "bg-green-100 text-green-800"
                              : analysisResult.score >= 75
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-red-100 text-red-800"
                          }`}
                        >
                          {analysisResult.score}/100
                        </Badge>
                      </motion.div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="origin-left mb-4"
                    >
                      <Progress value={analysisResult.score} className="h-3" />
                    </motion.div>
                    <p className="text-gray-700 leading-relaxed">{analysisResult.summary}</p>
                  </CardContent>
                </Card>

                {/* Detailed Analysis */}
                <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle>Detailed Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Tabs defaultValue="sections" className="w-full">
                      <TabsList className="grid w-full grid-cols-4 bg-purple-50">
                        <TabsTrigger value="sections">Sections</TabsTrigger>
                        <TabsTrigger value="strengths">Strengths</TabsTrigger>
                        <TabsTrigger value="improvements">Improvements</TabsTrigger>
                        <TabsTrigger value="keywords">Keywords</TabsTrigger>
                      </TabsList>

                      <TabsContent value="sections" className="space-y-4 mt-6">
                        {Object.entries(analysisResult.sections).map(([section, score], i) => (
                          <motion.div
                            key={section}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                          >
                            <div className="flex justify-between mb-2">
                              <span className="capitalize font-medium text-gray-700">{section}</span>
                              <span className="text-sm font-bold text-purple-600">{score}%</span>
                            </div>
                            <motion.div
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ delay: i * 0.1 + 0.2 }}
                              className="origin-left"
                            >
                              <Progress value={score} className="h-2" />
                            </motion.div>
                          </motion.div>
                        ))}
                      </TabsContent>

                      <TabsContent value="strengths" className="space-y-3 mt-6">
                        {analysisResult.strengths.map((strength, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg"
                          >
                            <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{strength}</span>
                          </motion.div>
                        ))}
                      </TabsContent>

                      <TabsContent value="improvements" className="space-y-3 mt-6">
                        {analysisResult.improvements.map((improvement, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-start space-x-3 p-3 bg-orange-50 rounded-lg"
                          >
                            <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{improvement}</span>
                          </motion.div>
                        ))}
                      </TabsContent>

                      <TabsContent value="keywords" className="mt-6">
                        <p className="text-sm text-gray-600 mb-4">
                          Keywords found in your resume that are ATS-friendly:
                        </p>
                        <motion.div
                          className="flex flex-wrap gap-2"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ staggerChildren: 0.05 }}
                        >
                          {analysisResult.keywords.map((keyword, i) => (
                            <motion.div
                              key={i}
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: i * 0.05 }}
                            >
                              <Badge variant="secondary" className="text-xs bg-purple-100 text-purple-700">
                                {keyword}
                              </Badge>
                            </motion.div>
                          ))}
                        </motion.div>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>

                {/* Action Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <Button className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg">
                    <Download className="w-4 h-4 mr-2" />
                    Download Report
                  </Button>
                  <Link href="/resume-builder" className="flex-1">
                    <Button variant="outline" className="w-full bg-white/50 backdrop-blur-sm">
                      <FileText className="w-4 h-4 mr-2" />
                      Build New Resume
                    </Button>
                  </Link>
                </motion.div>
              </motion.div>
            )}

            {!analysisResult && !isAnalyzing && (
              <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="w-24 h-24 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <BarChart3 className="w-12 h-12 text-purple-400" />
                  </motion.div>
                  <h3 className="text-2xl font-semibold mb-2">Ready to Analyze</h3>
                  <p className="text-gray-600 mb-8">Upload your resume to get started with AI-powered ATS analysis</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    {[
                      { icon: <TrendingUp className="w-5 h-5 text-purple-600" />, label: "ATS Score" },
                      { icon: <Eye className="w-5 h-5 text-blue-600" />, label: "Detailed Insights" },
                      { icon: <Target className="w-5 h-5 text-pink-600" />, label: "Optimization Tips" },
                    ].map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center justify-center space-x-2"
                      >
                        {item.icon}
                        <span>{item.label}</span>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
