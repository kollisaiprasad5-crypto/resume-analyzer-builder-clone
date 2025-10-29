"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { LogOut, ArrowRight, Upload, FileText, TrendingUp, CheckCircle } from "lucide-react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import AIChatBox from "@/components/ai-chat-box"
import RotatingRobot from "@/components/rotating-robot"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"

export default function Home() {
  const [user, setUser] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    setUser(userData ? JSON.parse(userData) : null)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("user")
    setUser(null)
    router.push("/")
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-white">
        {/* Header */}
        <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-violet-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">ATS</span>
              </div>
              <span className="text-lg font-bold text-gray-900">ATS Tracker</span>
            </Link>
            <div className="space-x-3">
              <Link href="/auth/signin">
                <Button variant="outline" className="border-gray-300 bg-transparent">
                  Sign In
                </Button>
              </Link>
              <Link href="/auth/signup">
                <Button className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700">
                  Sign Up
                </Button>
              </Link>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="bg-gradient-to-b from-white to-gray-50 py-20">
          <div className="container mx-auto px-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
              <div className="inline-block mb-6 px-4 py-2 bg-blue-100 rounded-full">
                <span className="text-sm font-semibold text-blue-700">✨ #1 ATS Resume Analyzer</span>
              </div>
              <h1 className="text-6xl md:text-7xl font-bold mb-6 text-gray-900 leading-tight">
                Build Your Professional
                <br />
                Resume Today
              </h1>
              <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
                Upload your resume and get an instant ATS compatibility score with detailed feedback. Or build a new
                resume using our professional templates.
              </p>

              {/* Robot Animation */}
              <div className="flex justify-center mb-16">
                <RotatingRobot />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/auth/signup">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white px-8 py-6 text-lg"
                  >
                    📤 Upload & Analyze Resume
                  </Button>
                </Link>
                <Link href="/auth/signup">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-gray-300 px-8 py-6 text-lg bg-transparent"
                  >
                    📋 Build New Resume
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-3 gap-8"
            >
              {/* Feature 1 */}
              <div className="p-8 bg-white rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all">
                <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                  <Upload className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Upload & Analyze</h3>
                <p className="text-gray-600 mb-6">
                  Upload your resume and get an instant ATS compatibility score with detailed analysis
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Real-time ATS score calculation
                  </li>
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Detailed improvement suggestions
                  </li>
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Keyword optimization analysis
                  </li>
                </ul>
              </div>

              {/* Feature 2 */}
              <div className="p-8 bg-white rounded-2xl border border-gray-200 hover:border-violet-300 hover:shadow-lg transition-all">
                <div className="w-16 h-16 bg-violet-100 rounded-xl flex items-center justify-center mb-6">
                  <FileText className="w-8 h-8 text-violet-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Professional Templates</h3>
                <p className="text-gray-600 mb-6">Choose from ATS-optimized templates designed by career experts</p>
                <ul className="space-y-3">
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    50+ professional templates
                  </li>
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Industry-specific designs
                  </li>
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    ATS-friendly formatting
                  </li>
                </ul>
              </div>

              {/* Feature 3 */}
              <div className="p-8 bg-white rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all">
                <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                  <TrendingUp className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Smart Analytics</h3>
                <p className="text-gray-600 mb-6">Get detailed insights and recommendations to improve your resume</p>
                <ul className="space-y-3">
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Comprehensive resume analysis
                  </li>
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Section-by-section feedback
                  </li>
                  <li className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Improvement recommendations
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">How It Works</h2>
              <p className="text-xl text-gray-600">Get your ATS score in just 3 simple steps</p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 relative">
              {/* Step 1 */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-24 h-24 bg-white border-4 border-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-blue-600">1</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Upload Resume</h3>
                <p className="text-gray-600">
                  Simply drag and drop your resume file or click to upload. We support PDF, DOC, and DOCX formats.
                </p>
              </motion.div>

              {/* Step 2 */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-center"
              >
                <div className="w-24 h-24 bg-white border-4 border-violet-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-violet-600">2</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Get ATS Score</h3>
                <p className="text-gray-600">
                  Our AI analyzes your resume against ATS requirements and provides an instant compatibility score.
                </p>
              </motion.div>

              {/* Step 3 */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-center"
              >
                <div className="w-24 h-24 bg-white border-4 border-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-blue-600">3</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Download Report</h3>
                <p className="text-gray-600">
                  Follow our recommendations to improve your score, then download your detailed PDF report.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-violet-600">
          <div className="container mx-auto px-4 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Ready to Optimize Your Resume?</h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Join thousands of job seekers who have improved their ATS scores and landed their dream jobs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/auth/signup">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-6 text-lg">
                    Start Free Analysis
                  </Button>
                </Link>
                <Link href="/auth/signup">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg bg-transparent"
                  >
                    Build New Resume
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-300 py-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              {/* Brand */}
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-violet-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">ATS</span>
                  </div>
                  <div>
                    <p className="font-bold text-white">ATS Tracker +</p>
                    <p className="text-sm">Resume Builder</p>
                  </div>
                </div>
                <p className="text-sm text-gray-400">
                  The most accurate ATS resume analyzer and builder. Get instant scores and build professional resumes.
                </p>
              </div>

              {/* Product */}
              <div>
                <h4 className="font-bold text-white mb-4">Product</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link href="/analyzer" className="hover:text-white transition">
                      Resume Analyzer
                    </Link>
                  </li>
                  <li>
                    <Link href="/templates" className="hover:text-white transition">
                      Resume Builder
                    </Link>
                  </li>
                  <li>
                    <Link href="/templates" className="hover:text-white transition">
                      Templates
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Support */}
              <div>
                <h4 className="font-bold text-white mb-4">Support</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="#" className="hover:text-white transition">
                      Help Center
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition">
                      Contact Us
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition">
                      Career Guides
                    </a>
                  </li>
                </ul>
              </div>

              {/* Company */}
              <div>
                <h4 className="font-bold text-white mb-4">Company</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="#" className="hover:text-white transition">
                      About
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition">
                      Privacy
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition">
                      Terms
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
              <p>&copy; 2025 ATS Tracker. All rights reserved.</p>
            </div>
          </div>
        </footer>

        <AIChatBox />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-white">
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-violet-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">ATS</span>
            </div>
            <span className="text-lg font-bold text-gray-900">ATS Resume Analyzer</span>
          </Link>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Welcome, {user.name}</span>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 text-gray-900">Welcome Back!</h1>
          <p className="text-xl text-gray-600">Build, analyze, and optimize your resume</p>
        </motion.div>

        <div className="flex justify-center mb-16">
          <RotatingRobot />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              title: "Create Resume",
              description: "Build a professional ATS-optimized resume from scratch",
              href: "/templates",
              color: "from-blue-500 to-blue-600",
            },
            {
              title: "Analyze Resume",
              description: "Upload your resume and get instant ATS score and feedback",
              href: "/analyzer",
              color: "from-violet-500 to-violet-600",
            },
          ].map((action, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <Link href={action.href}>
                <Card className="shadow-xl border-0 h-full cursor-pointer hover:shadow-2xl transition-all overflow-hidden group">
                  <div className={`bg-gradient-to-br ${action.color} h-32 relative overflow-hidden`}>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY }}
                      className="absolute -right-16 -top-16"
                    >
                      <Upload className="w-40 h-40 text-white/20" />
                    </motion.div>
                  </div>
                  <CardHeader>
                    <CardTitle>{action.title}</CardTitle>
                    <CardDescription>{action.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full group-hover:translate-x-2 transition-transform bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700">
                      Get Started <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </main>

      <AIChatBox />
    </div>
  )
}
