"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Brain, LogOut, FileText, Save, Download, Sparkles } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"

export default function AIBuilderPage() {
  const [user, setUser] = useState<any>(null)
  const [jobTitle, setJobTitle] = useState("")
  const [industry, setIndustry] = useState("")
  const [experience, setExperience] = useState("")
  const [generatedContent, setGeneratedContent] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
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
    if (!jobTitle || !industry) return

    setIsGenerating(true)

    setTimeout(() => {
      const mockContent = `PROFESSIONAL SUMMARY
Accomplished ${jobTitle} with ${experience || "5+"} years of proven expertise in ${industry}. Demonstrated success in driving strategic initiatives, leading cross-functional teams, and delivering measurable business results. Passionate about leveraging innovation and best practices to solve complex challenges and contribute to organizational growth.

KEY COMPETENCIES
• Strategic Planning & Execution
• Team Leadership & Mentoring
• Project Management
• Process Optimization
• Data-Driven Decision Making
• Stakeholder Management
• Budget Management
• Industry Best Practices

PROFESSIONAL EXPERIENCE
${jobTitle} | Leading Organization (2022 - Present)
• Spearheaded strategic initiatives resulting in 35% improvement in operational efficiency
• Led cross-functional team of 8+ professionals to deliver projects on time and within budget
• Implemented innovative solutions reducing costs by $500K+ annually
• Mentored and developed 5+ junior team members, resulting in 2 promotions

Senior ${jobTitle} | Industry Leader (2019 - 2022)
• Managed portfolio of $5M+ projects with 98% on-time delivery rate
• Developed and executed strategies increasing market share by 25%
• Recognized for exceptional leadership and consistently exceeded performance targets

EDUCATION
Bachelor of Science in ${industry}
Master of Business Administration (MBA)
Relevant Certifications & Professional Development

TECHNICAL SKILLS
Project Management Tools • Data Analysis • Strategic Planning • Industry Software • Modern Technologies

This AI-generated content is optimized for ATS systems and includes keyword-rich descriptions tailored to ${industry}.`

      setGeneratedContent(mockContent)
      setIsGenerating(false)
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      {/* Header */}
      <header className="border-b bg-white/40 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Brain className="w-6 h-6 text-purple-600" />
            <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              AI Resume Builder
            </span>
          </Link>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm">
              <span className="text-gray-600">{user.name}</span>
            </div>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <h1 className="text-4xl font-bold mb-2">AI-Powered Resume Builder</h1>
          <p className="text-gray-600">Let AI generate optimized resume content for your career</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Sparkles className="w-5 h-5 mr-2 text-purple-600" />
                  Generate Content
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="job-title">Job Title</Label>
                  <Input
                    id="job-title"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="e.g., Software Engineer, Product Manager"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="industry">Industry/Field</Label>
                  <Input
                    id="industry"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    placeholder="e.g., Technology, Finance, Healthcare"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience">Years of Experience</Label>
                  <Input
                    id="experience"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="e.g., 5, 10, 15 years"
                  />
                </div>

                <Button
                  onClick={generateWithAI}
                  disabled={!jobTitle || !industry || isGenerating}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                >
                  {isGenerating ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                      >
                        <Brain className="w-4 h-4 mr-2" />
                      </motion.div>
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Content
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
                    <CardTitle>Generated Resume Content</CardTitle>
                    <CardDescription>ATS-optimized and ready to use</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gray-50 p-6 rounded-lg whitespace-pre-wrap font-mono text-sm leading-relaxed text-gray-700 max-h-96 overflow-y-auto">
                      {generatedContent}
                    </div>
                  </CardContent>
                </Card>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <Button className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                    <FileText className="w-4 h-4 mr-2" />
                    Edit in Builder
                  </Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <Download className="w-4 h-4 mr-2" />
                    Copy Content
                  </Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <Save className="w-4 h-4 mr-2" />
                    Save as Draft
                  </Button>
                </div>

                {/* Tips Card */}
                <Card className="shadow-xl border-0 bg-blue-50 border-l-4 border-blue-600">
                  <CardContent className="pt-6">
                    <h4 className="font-semibold mb-3 text-blue-900">💡 Tips for Best Results:</h4>
                    <ul className="space-y-2 text-sm text-blue-800">
                      <li>✓ Edit the generated content to match your actual experience</li>
                      <li>✓ Add specific numbers and metrics to strengthen impact</li>
                      <li>✓ Include relevant certifications and achievements</li>
                      <li>✓ Tailor keywords to match your target job description</li>
                      <li>✓ Keep sections concise but impactful</li>
                    </ul>
                  </CardContent>
                </Card>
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
                  <h3 className="text-2xl font-semibold mb-2">AI Content Generator</h3>
                  <p className="text-gray-600">Fill in your details to generate ATS-optimized resume content</p>
                </CardContent>
              </Card>
            )}

            {isGenerating && (
              <Card className="shadow-xl border-0 bg-white/80">
                <CardContent className="p-12 text-center">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                    className="mb-8"
                  >
                    <div className="w-32 h-32 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full flex items-center justify-center mx-auto">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                      >
                        <Sparkles className="w-16 h-16 text-purple-600" />
                      </motion.div>
                    </div>
                  </motion.div>
                  <h3 className="text-2xl font-semibold mb-2">AI is Creating Your Content</h3>
                  <p className="text-gray-600 mb-8">
                    Using advanced language models to generate personalized resume content...
                  </p>
                  <div className="space-y-3 max-w-md mx-auto">
                    {[
                      { label: "Analyzing job market trends", value: 100 },
                      { label: "Generating professional content", value: 75 },
                      { label: "Optimizing for ATS systems", value: 50 },
                      { label: "Finalizing content", value: 25 },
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
                        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-purple-600 to-blue-600"
                            animate={{ width: `${item.value}%` }}
                            transition={{ duration: 1 }}
                          />
                        </div>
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
