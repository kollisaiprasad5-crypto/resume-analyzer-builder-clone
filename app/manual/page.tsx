"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  FileText,
  Home,
  ArrowLeft,
  Upload,
  BarChart3,
  Eye,
  Download,
  User,
  Settings,
  HelpCircle,
  CheckCircle,
  AlertTriangle,
  Info,
  Zap,
  Target,
  Brain,
  Palette,
} from "lucide-react"
import Link from "next/link"

export default function UserManualPage() {
  const [activeSection, setActiveSection] = useState("getting-started")

  const sections = [
    { id: "getting-started", title: "Getting Started", icon: <User className="w-4 h-4" /> },
    { id: "ats-analysis", title: "ATS Analysis", icon: <BarChart3 className="w-4 h-4" /> },
    { id: "resume-builder", title: "Resume Builder", icon: <FileText className="w-4 h-4" /> },
    { id: "ml-algorithms", title: "ML Algorithms", icon: <Brain className="w-4 h-4" /> },
    { id: "troubleshooting", title: "Troubleshooting", icon: <HelpCircle className="w-4 h-4" /> },
  ]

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
                <BarChart3 className="w-4 h-4 mr-2" />
                Dashboard
              </Button>
            </Link>
            <Link href="/resume-builder">
              <Button variant="ghost" size="sm">
                <FileText className="w-4 h-4 mr-2" />
                Resume Builder
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-3xl font-bold mb-2">User Manual</h1>
          <p className="text-gray-600">Complete guide to using ATS Tracker + Resume Builder</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card className="shadow-lg border-0 sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg">Contents</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <nav className="space-y-1">
                  {sections.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-50 transition-colors ${
                        activeSection === section.id
                          ? "bg-blue-50 text-blue-700 border-r-2 border-blue-600"
                          : "text-gray-700"
                      }`}
                    >
                      {section.icon}
                      <span className="text-sm font-medium">{section.title}</span>
                    </button>
                  ))}
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card className="shadow-lg border-0">
              <CardContent className="p-8">
                {/* Getting Started */}
                {activeSection === "getting-started" && (
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-2xl font-bold mb-4 flex items-center">
                        <User className="w-6 h-6 mr-3 text-blue-600" />
                        Getting Started
                      </h2>
                      <p className="text-gray-600 mb-6">
                        Welcome to ATS Tracker + Resume Builder! This guide will help you get started with our
                        AI-powered platform.
                      </p>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-semibold mb-3 flex items-center">
                          <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                          Step 1: Create Your Account
                        </h3>
                        <div className="bg-gray-50 rounded-lg p-4 mb-4">
                          <ol className="list-decimal list-inside space-y-2 text-sm">
                            <li>Click "Get Started" or "Sign Up" on the homepage</li>
                            <li>Fill in your name, email, and create a secure password</li>
                            <li>Confirm your password and click "Create Account"</li>
                            <li>You'll be automatically logged in and redirected to the dashboard</li>
                          </ol>
                        </div>
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                          <div className="flex items-start space-x-2">
                            <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                            <div className="text-sm text-blue-800">
                              <p className="font-medium mb-1">Demo Account Available</p>
                              <p>You can try the platform using our demo account:</p>
                              <p className="font-mono text-xs mt-1">Email: demo@atsresume.com</p>
                              <p className="font-mono text-xs">Password: demo123</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold mb-3 flex items-center">
                          <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                          Step 2: Navigate the Dashboard
                        </h3>
                        <p className="text-gray-600 mb-4">
                          Once logged in, you'll see the main dashboard with two primary options:
                        </p>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="border border-gray-200 rounded-lg p-4">
                            <div className="flex items-center space-x-2 mb-2">
                              <BarChart3 className="w-5 h-5 text-blue-600" />
                              <h4 className="font-semibold">ATS Analysis</h4>
                            </div>
                            <p className="text-sm text-gray-600">
                              Upload your existing resume for AI-powered analysis and optimization suggestions.
                            </p>
                          </div>
                          <div className="border border-gray-200 rounded-lg p-4">
                            <div className="flex items-center space-x-2 mb-2">
                              <FileText className="w-5 h-5 text-purple-600" />
                              <h4 className="font-semibold">Resume Builder</h4>
                            </div>
                            <p className="text-sm text-gray-600">
                              Create a new resume from scratch using our professional templates and guided process.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold mb-3 flex items-center">
                          <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                          Step 3: Choose Your Path
                        </h3>
                        <p className="text-gray-600 mb-4">Depending on your needs, you can either:</p>
                        <div className="space-y-3">
                          <div className="flex items-start space-x-3">
                            <Badge className="bg-blue-100 text-blue-800">Option A</Badge>
                            <div>
                              <p className="font-medium">Analyze Existing Resume</p>
                              <p className="text-sm text-gray-600">
                                If you already have a resume, start with the ATS Analysis to identify areas for
                                improvement.
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start space-x-3">
                            <Badge className="bg-purple-100 text-purple-800">Option B</Badge>
                            <div>
                              <p className="font-medium">Build New Resume</p>
                              <p className="text-sm text-gray-600">
                                If you're starting fresh or want a complete redesign, use the Resume Builder.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* ATS Analysis */}
                {activeSection === "ats-analysis" && (
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-2xl font-bold mb-4 flex items-center">
                        <BarChart3 className="w-6 h-6 mr-3 text-blue-600" />
                        ATS Analysis
                      </h2>
                      <p className="text-gray-600 mb-6">
                        Our AI-powered ATS analysis helps you optimize your resume for Applicant Tracking Systems used
                        by employers.
                      </p>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-semibold mb-3 flex items-center">
                          <Upload className="w-5 h-5 mr-2 text-blue-600" />
                          How to Upload Your Resume
                        </h3>
                        <div className="bg-gray-50 rounded-lg p-4 mb-4">
                          <ol className="list-decimal list-inside space-y-2 text-sm">
                            <li>Navigate to the Dashboard</li>
                            <li>Click on the upload area or drag and drop your PDF file</li>
                            <li>Ensure your file is in PDF format (other formats are not supported)</li>
                            <li>Click "Analyze Resume" to start the process</li>
                            <li>Wait 2-3 minutes for the AI analysis to complete</li>
                          </ol>
                        </div>
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                          <div className="flex items-start space-x-2">
                            <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                            <div className="text-sm text-yellow-800">
                              <p className="font-medium mb-1">File Requirements</p>
                              <ul className="list-disc list-inside space-y-1">
                                <li>Only PDF files are accepted</li>
                                <li>Maximum file size: 10MB</li>
                                <li>Text should be selectable (not scanned images)</li>
                                <li>Avoid password-protected files</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold mb-3 flex items-center">
                          <Target className="w-5 h-5 mr-2 text-green-600" />
                          Understanding Your Score
                        </h3>
                        <p className="text-gray-600 mb-4">
                          Your ATS compatibility score is calculated based on multiple factors:
                        </p>
                        <div className="grid md:grid-cols-3 gap-4 mb-4">
                          <div className="border border-green-200 bg-green-50 rounded-lg p-4">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-green-700 mb-1">90-100</div>
                              <div className="text-sm font-medium text-green-600">Excellent</div>
                            </div>
                          </div>
                          <div className="border border-yellow-200 bg-yellow-50 rounded-lg p-4">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-yellow-700 mb-1">75-89</div>
                              <div className="text-sm font-medium text-yellow-600">Good</div>
                            </div>
                          </div>
                          <div className="border border-red-200 bg-red-50 rounded-lg p-4">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-red-700 mb-1">Below 75</div>
                              <div className="text-sm font-medium text-red-600">Needs Work</div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold mb-3 flex items-center">
                          <Eye className="w-5 h-5 mr-2 text-purple-600" />
                          Reading Your Analysis Report
                        </h3>
                        <p className="text-gray-600 mb-4">Your analysis report includes several key sections:</p>
                        <div className="space-y-4">
                          <div className="border border-gray-200 rounded-lg p-4">
                            <h4 className="font-semibold mb-2 flex items-center">
                              <BarChart3 className="w-4 h-4 mr-2 text-blue-600" />
                              Section Scores
                            </h4>
                            <p className="text-sm text-gray-600">
                              Individual scores for Contact Info, Summary, Experience, Education, and Skills sections.
                            </p>
                          </div>
                          <div className="border border-gray-200 rounded-lg p-4">
                            <h4 className="font-semibold mb-2 flex items-center">
                              <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                              Strengths
                            </h4>
                            <p className="text-sm text-gray-600">
                              What your resume does well and should be maintained.
                            </p>
                          </div>
                          <div className="border border-gray-200 rounded-lg p-4">
                            <h4 className="font-semibold mb-2 flex items-center">
                              <AlertTriangle className="w-4 h-4 mr-2 text-yellow-600" />
                              Improvements
                            </h4>
                            <p className="text-sm text-gray-600">
                              Specific recommendations to enhance your resume's ATS compatibility.
                            </p>
                          </div>
                          <div className="border border-gray-200 rounded-lg p-4">
                            <h4 className="font-semibold mb-2 flex items-center">
                              <Zap className="w-4 h-4 mr-2 text-purple-600" />
                              Keywords
                            </h4>
                            <p className="text-sm text-gray-600">Industry-relevant keywords found in your resume.</p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold mb-3 flex items-center">
                          <Download className="w-5 h-5 mr-2 text-gray-600" />
                          Downloading Your Report
                        </h3>
                        <p className="text-gray-600 mb-4">
                          After analysis, you can download a detailed PDF report containing:
                        </p>
                        <ul className="list-disc list-inside space-y-1 text-sm text-gray-600 ml-4">
                          <li>Complete analysis summary</li>
                          <li>Section-by-section breakdown</li>
                          <li>Actionable improvement recommendations</li>
                          <li>Industry-specific keyword suggestions</li>
                          <li>ATS optimization checklist</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {/* Resume Builder */}
                {activeSection === "resume-builder" && (
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-2xl font-bold mb-4 flex items-center">
                        <FileText className="w-6 h-6 mr-3 text-purple-600" />
                        Resume Builder
                      </h2>
                      <p className="text-gray-600 mb-6">
                        Create professional, ATS-optimized resumes using our guided builder and customizable templates.
                      </p>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-semibold mb-3 flex items-center">
                          <Palette className="w-5 h-5 mr-2 text-blue-600" />
                          Choosing a Template
                        </h3>
                        <p className="text-gray-600 mb-4">
                          Start by selecting a template that matches your industry and career level:
                        </p>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="border border-gray-200 rounded-lg p-4">
                            <h4 className="font-semibold mb-2">Modern Professional</h4>
                            <p className="text-sm text-gray-600">
                              Clean, modern design perfect for tech and business roles. Features clear sections and
                              professional typography.
                            </p>
                          </div>
                          <div className="border border-gray-200 rounded-lg p-4">
                            <h4 className="font-semibold mb-2">Creative Designer</h4>
                            <p className="text-sm text-gray-600">
                              Eye-catching design for creative professionals. Includes space for portfolio links and
                              creative elements.
                            </p>
                          </div>
                          <div className="border border-gray-200 rounded-lg p-4">
                            <h4 className="font-semibold mb-2">Executive</h4>
                            <p className="text-sm text-gray-600">
                              Sophisticated layout for senior-level positions. Emphasizes leadership experience and
                              achievements.
                            </p>
                          </div>
                          <div className="border border-gray-200 rounded-lg p-4">
                            <h4 className="font-semibold mb-2">Minimal</h4>
                            <p className="text-sm text-gray-600">
                              Simple, clean design that focuses on content. Ideal for traditional industries and
                              academic positions.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold mb-3 flex items-center">
                          <User className="w-5 h-5 mr-2 text-green-600" />
                          Step-by-Step Process
                        </h3>
                        <p className="text-gray-600 mb-4">The resume builder guides you through 6 easy steps:</p>
                        <div className="space-y-4">
                          {[
                            {
                              step: 1,
                              title: "Template Selection",
                              desc: "Choose from our professionally designed templates",
                            },
                            {
                              step: 2,
                              title: "Personal Information",
                              desc: "Add your contact details and professional summary",
                            },
                            {
                              step: 3,
                              title: "Work Experience",
                              desc: "Detail your professional experience with achievements",
                            },
                            {
                              step: 4,
                              title: "Education",
                              desc: "Include your educational background and certifications",
                            },
                            {
                              step: 5,
                              title: "Skills",
                              desc: "List your technical and soft skills with proficiency levels",
                            },
                            {
                              step: 6,
                              title: "Preview & Download",
                              desc: "Review your resume and download in PDF format",
                            },
                          ].map((item) => (
                            <div
                              key={item.step}
                              className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg"
                            >
                              <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                                {item.step}
                              </div>
                              <div>
                                <h4 className="font-semibold mb-1">{item.title}</h4>
                                <p className="text-sm text-gray-600">{item.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold mb-3 flex items-center">
                          <Settings className="w-5 h-5 mr-2 text-gray-600" />
                          Tips for Best Results
                        </h3>
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                          <div className="space-y-3">
                            <div className="flex items-start space-x-2">
                              <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                              <p className="text-sm text-blue-800">
                                Use action verbs to start bullet points (e.g., "Developed," "Managed," "Increased")
                              </p>
                            </div>
                            <div className="flex items-start space-x-2">
                              <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                              <p className="text-sm text-blue-800">
                                Quantify achievements with numbers and percentages when possible
                              </p>
                            </div>
                            <div className="flex items-start space-x-2">
                              <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                              <p className="text-sm text-blue-800">
                                Keep descriptions concise but informative (2-3 lines per role)
                              </p>
                            </div>
                            <div className="flex items-start space-x-2">
                              <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                              <p className="text-sm text-blue-800">
                                Include relevant keywords from job descriptions you're targeting
                              </p>
                            </div>
                            <div className="flex items-start space-x-2">
                              <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                              <p className="text-sm text-blue-800">
                                Proofread carefully for spelling and grammar errors
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* ML Algorithms */}
                {activeSection === "ml-algorithms" && (
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-2xl font-bold mb-4 flex items-center">
                        <Brain className="w-6 h-6 mr-3 text-purple-600" />
                        Machine Learning Algorithms
                      </h2>
                      <p className="text-gray-600 mb-6">
                        Learn about the advanced AI and machine learning technologies powering our ATS analysis
                        platform.
                      </p>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-semibold mb-3 flex items-center">
                          <Target className="w-5 h-5 mr-2 text-blue-600" />
                          Project Objective
                        </h3>
                        <div className="bg-gray-50 rounded-lg p-6">
                          <p className="text-gray-700 mb-4">
                            The primary objective of this project is to develop an intelligent, ML-powered platform
                            that:
                          </p>
                          <ul className="list-disc list-inside space-y-2 text-sm text-gray-600 ml-4">
                            <li>Analyzes resume compatibility with Applicant Tracking Systems (ATS)</li>
                            <li>Provides actionable optimization recommendations</li>
                            <li>Helps job seekers improve their application success rates</li>
                            <li>Automates the resume review process using advanced NLP techniques</li>
                            <li>Offers data-driven insights for career advancement</li>
                          </ul>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold mb-3 flex items-center">
                          <Brain className="w-5 h-5 mr-2 text-purple-600" />
                          Core ML Algorithms
                        </h3>
                        <div className="space-y-4">
                          <div className="border border-gray-200 rounded-lg p-4">
                            <h4 className="font-semibold mb-2 flex items-center">
                              <Badge className="mr-2 bg-blue-100 text-blue-800">NLP</Badge>
                              Natural Language Processing
                            </h4>
                            <p className="text-sm text-gray-600 mb-2">
                              Used for text extraction, parsing, and semantic analysis of resume content.
                            </p>
                            <ul className="list-disc list-inside text-xs text-gray-500 ml-4">
                              <li>Text tokenization and preprocessing</li>
                              <li>Named entity recognition for contact information</li>
                              <li>Sentiment analysis for professional tone assessment</li>
                            </ul>
                          </div>

                          <div className="border border-gray-200 rounded-lg p-4">
                            <h4 className="font-semibold mb-2 flex items-center">
                              <Badge className="mr-2 bg-green-100 text-green-800">TF-IDF</Badge>
                              Term Frequency-Inverse Document Frequency
                            </h4>
                            <p className="text-sm text-gray-600 mb-2">
                              Analyzes keyword relevance and density for ATS optimization.
                            </p>
                            <ul className="list-disc list-inside text-xs text-gray-500 ml-4">
                              <li>Keyword extraction and ranking</li>
                              <li>Industry-specific term identification</li>
                              <li>Content relevance scoring</li>
                            </ul>
                          </div>

                          <div className="border border-gray-200 rounded-lg p-4">
                            <h4 className="font-semibold mb-2 flex items-center">
                              <Badge className="mr-2 bg-purple-100 text-purple-800">BERT</Badge>
                              Bidirectional Encoder Representations
                            </h4>
                            <p className="text-sm text-gray-600 mb-2">
                              Advanced transformer model for contextual understanding and similarity matching.
                            </p>
                            <ul className="list-disc list-inside text-xs text-gray-500 ml-4">
                              <li>Contextual word embeddings</li>
                              <li>Semantic similarity analysis</li>
                              <li>Job description matching</li>
                            </ul>
                          </div>

                          <div className="border border-gray-200 rounded-lg p-4">
                            <h4 className="font-semibold mb-2 flex items-center">
                              <Badge className="mr-2 bg-yellow-100 text-yellow-800">Classification</Badge>
                              Machine Learning Classification
                            </h4>
                            <p className="text-sm text-gray-600 mb-2">
                              Trained models for section identification and content categorization.
                            </p>
                            <ul className="list-disc list-inside text-xs text-gray-500 ml-4">
                              <li>Resume section classification</li>
                              <li>Skill categorization</li>
                              <li>Experience level assessment</li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold mb-3 flex items-center">
                          <FileText className="w-5 h-5 mr-2 text-green-600" />
                          Research Foundation
                        </h3>
                        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                          <p className="text-green-800 mb-4 font-medium">
                            Our algorithms are based on extensive research in:
                          </p>
                          <div className="space-y-3">
                            <div>
                              <h4 className="font-semibold text-green-900 mb-1">ATS Parsing Mechanisms</h4>
                              <p className="text-sm text-green-700">
                                Analysis of how major ATS systems parse and rank resumes, including keyword matching
                                algorithms and formatting requirements.
                              </p>
                            </div>
                            <div>
                              <h4 className="font-semibold text-green-900 mb-1">Recruitment Industry Standards</h4>
                              <p className="text-sm text-green-700">
                                Best practices from HR professionals and recruitment specialists for resume optimization
                                and candidate screening.
                              </p>
                            </div>
                            <div>
                              <h4 className="font-semibold text-green-900 mb-1">
                                Natural Language Processing Research
                              </h4>
                              <p className="text-sm text-green-700">
                                Latest developments in NLP for document analysis, including transformer models and
                                semantic understanding techniques.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold mb-3 flex items-center">
                          <BarChart3 className="w-5 h-5 mr-2 text-orange-600" />
                          Data Processing Pipeline
                        </h3>
                        <div className="space-y-4">
                          {[
                            { step: 1, title: "Document Parsing", desc: "Extract text and structure from PDF files" },
                            {
                              step: 2,
                              title: "Text Preprocessing",
                              desc: "Clean and normalize text data for analysis",
                            },
                            {
                              step: 3,
                              title: "Feature Extraction",
                              desc: "Identify key features using NLP techniques",
                            },
                            {
                              step: 4,
                              title: "ML Analysis",
                              desc: "Apply trained models for scoring and classification",
                            },
                            {
                              step: 5,
                              title: "Recommendation Engine",
                              desc: "Generate personalized improvement suggestions",
                            },
                            { step: 6, title: "Report Generation", desc: "Compile results into actionable insights" },
                          ].map((item) => (
                            <div
                              key={item.step}
                              className="flex items-center space-x-4 p-3 bg-orange-50 border border-orange-200 rounded-lg"
                            >
                              <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                                {item.step}
                              </div>
                              <div>
                                <h4 className="font-semibold text-orange-900">{item.title}</h4>
                                <p className="text-sm text-orange-700">{item.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Troubleshooting */}
                {activeSection === "troubleshooting" && (
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-2xl font-bold mb-4 flex items-center">
                        <HelpCircle className="w-6 h-6 mr-3 text-red-600" />
                        Troubleshooting
                      </h2>
                      <p className="text-gray-600 mb-6">
                        Common issues and solutions to help you get the most out of our platform.
                      </p>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-semibold mb-4">Common Issues</h3>
                        <div className="space-y-4">
                          <div className="border border-gray-200 rounded-lg p-4">
                            <h4 className="font-semibold mb-2 flex items-center text-red-700">
                              <AlertTriangle className="w-4 h-4 mr-2" />
                              File Upload Not Working
                            </h4>
                            <div className="text-sm text-gray-600 space-y-2">
                              <p>
                                <strong>Symptoms:</strong> Upload button doesn't respond or file isn't accepted
                              </p>
                              <p>
                                <strong>Solutions:</strong>
                              </p>
                              <ul className="list-disc list-inside ml-4 space-y-1">
                                <li>Ensure your file is in PDF format</li>
                                <li>Check file size is under 10MB</li>
                                <li>Try refreshing the page and uploading again</li>
                                <li>Clear your browser cache and cookies</li>
                                <li>Try using a different browser</li>
                              </ul>
                            </div>
                          </div>

                          <div className="border border-gray-200 rounded-lg p-4">
                            <h4 className="font-semibold mb-2 flex items-center text-red-700">
                              <AlertTriangle className="w-4 h-4 mr-2" />
                              Analysis Taking Too Long
                            </h4>
                            <div className="text-sm text-gray-600 space-y-2">
                              <p>
                                <strong>Symptoms:</strong> Analysis stuck on "Analyzing..." for more than 5 minutes
                              </p>
                              <p>
                                <strong>Solutions:</strong>
                              </p>
                              <ul className="list-disc list-inside ml-4 space-y-1">
                                <li>Wait a bit longer - complex resumes may take up to 5 minutes</li>
                                <li>Check your internet connection</li>
                                <li>Refresh the page and try again</li>
                                <li>Ensure your PDF contains selectable text (not scanned images)</li>
                              </ul>
                            </div>
                          </div>

                          <div className="border border-gray-200 rounded-lg p-4">
                            <h4 className="font-semibold mb-2 flex items-center text-red-700">
                              <AlertTriangle className="w-4 h-4 mr-2" />
                              Resume Builder Templates Not Loading
                            </h4>
                            <div className="text-sm text-gray-600 space-y-2">
                              <p>
                                <strong>Symptoms:</strong> Template previews show as blank or don't load
                              </p>
                              <p>
                                <strong>Solutions:</strong>
                              </p>
                              <ul className="list-disc list-inside ml-4 space-y-1">
                                <li>Check your internet connection</li>
                                <li>Disable ad blockers temporarily</li>
                                <li>Clear browser cache and reload</li>
                                <li>Try using an incognito/private browsing window</li>
                              </ul>
                            </div>
                          </div>

                          <div className="border border-gray-200 rounded-lg p-4">
                            <h4 className="font-semibold mb-2 flex items-center text-red-700">
                              <AlertTriangle className="w-4 h-4 mr-2" />
                              Login Issues
                            </h4>
                            <div className="text-sm text-gray-600 space-y-2">
                              <p>
                                <strong>Symptoms:</strong> Can't sign in with correct credentials
                              </p>
                              <p>
                                <strong>Solutions:</strong>
                              </p>
                              <ul className="list-disc list-inside ml-4 space-y-1">
                                <li>Double-check your email and password</li>
                                <li>Try the demo account: demo@atsresume.com / demo123</li>
                                <li>Clear browser cookies and try again</li>
                                <li>Make sure JavaScript is enabled</li>
                                <li>Try creating a new account if issues persist</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold mb-4">Browser Compatibility</h3>
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                          <p className="text-blue-800 mb-3 font-medium">Recommended Browsers:</p>
                          <div className="grid md:grid-cols-2 gap-3">
                            <div className="flex items-center space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="text-sm text-blue-700">Chrome 90+</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="text-sm text-blue-700">Firefox 88+</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="text-sm text-blue-700">Safari 14+</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="text-sm text-blue-700">Edge 90+</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold mb-4">Still Need Help?</h3>
                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                          <p className="text-gray-700 mb-4">
                            If you're still experiencing issues after trying these solutions:
                          </p>
                          <div className="space-y-3">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                                1
                              </div>
                              <p className="text-sm text-gray-600">
                                Try the demo account to test if the issue is account-specific
                              </p>
                            </div>
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                                2
                              </div>
                              <p className="text-sm text-gray-600">
                                Check our status page for any ongoing service issues
                              </p>
                            </div>
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                                3
                              </div>
                              <p className="text-sm text-gray-600">
                                Contact our support team with details about your issue
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
