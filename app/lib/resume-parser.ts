// This works with plain text files and basic PDF text extraction without external CDN

export async function extractTextFromPDF(file: File): Promise<string> {
  // Handle text files directly
  if (file.type === "text/plain" || file.name.endsWith(".txt")) {
    return await file.text()
  }

  // Handle PDF files with a simple approach
  if (file.type === "application/pdf" || file.name.endsWith(".pdf")) {
    try {
      // Try to extract text from PDF using a simple method
      const arrayBuffer = await file.arrayBuffer()
      const text = extractTextFromPDFBuffer(arrayBuffer)
      return text || "Unable to extract text from PDF. Please ensure the PDF contains selectable text."
    } catch (error) {
      console.error("PDF extraction error:", error)
      return "Unable to extract text from PDF. Please ensure the PDF contains selectable text."
    }
  }

  // Handle DOCX files
  if (
    file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    file.name.endsWith(".docx")
  ) {
    return "DOCX support requires additional processing. Please convert to PDF or TXT."
  }

  // Handle DOC files
  if (file.type === "application/msword" || file.name.endsWith(".doc")) {
    return "DOC support requires additional processing. Please convert to PDF or TXT."
  }

  return "Unsupported file format. Please upload PDF or TXT files."
}

// Simple PDF text extraction from buffer
function extractTextFromPDFBuffer(arrayBuffer: ArrayBuffer): string {
  try {
    const view = new Uint8Array(arrayBuffer)
    let text = ""

    // Convert bytes to string and extract readable text
    for (let i = 0; i < view.length; i++) {
      const byte = view[i]
      // Include printable ASCII characters and common extended characters
      if ((byte >= 32 && byte <= 126) || byte === 10 || byte === 13 || byte >= 160) {
        text += String.fromCharCode(byte)
      }
    }

    // Clean up the extracted text
    text = text
      .replace(/\x00/g, "") // Remove null characters
      .replace(/\s+/g, " ") // Normalize whitespace
      .trim()

    return text || ""
  } catch (error) {
    console.error("Error extracting text from PDF buffer:", error)
    return ""
  }
}

export function analyzeResumeContent(
  resumeText: string,
  requiredSkills: string[],
): {
  foundSkills: string[]
  missingSkills: string[]
  skillMatchPercentage: number
  keywordDensity: number
  hasExperience: boolean
  hasEducation: boolean
  hasProjects: boolean
  hasCertifications: boolean
  experienceYears: number
  sections: Record<string, number>
} {
  const lowerText = resumeText.toLowerCase()

  // Find skills - case insensitive matching
  const foundSkills = requiredSkills.filter((skill) => {
    const skillLower = skill.toLowerCase()
    // Match whole words to avoid partial matches
    const regex = new RegExp(`\\b${skillLower}\\b`, "i")
    return regex.test(lowerText)
  })

  const missingSkills = requiredSkills.filter((skill) => !foundSkills.includes(skill))

  // Calculate skill match percentage
  const skillMatchPercentage =
    requiredSkills.length > 0 ? Math.round((foundSkills.length / requiredSkills.length) * 100) : 0

  // Calculate keyword density
  const totalWords = resumeText.split(/\s+/).length
  const skillWords = foundSkills.reduce((count, skill) => {
    const regex = new RegExp(`\\b${skill.toLowerCase()}\\b`, "gi")
    return count + (resumeText.match(regex) || []).length
  }, 0)
  const keywordDensity = totalWords > 0 ? Math.round((skillWords / totalWords) * 100) : 0

  // Check for sections
  const hasExperience = /experience|employment|work history|professional experience/.test(lowerText)
  const hasEducation = /education|degree|university|college|bachelor|master/.test(lowerText)
  const hasProjects = /project|portfolio|github|developed|built|created/.test(lowerText)
  const hasCertifications = /certification|certified|certificate|credential/.test(lowerText)

  // Estimate experience years
  const yearMatches = resumeText.match(/\b(20\d{2}|19\d{2})\b/g) || []
  const years = yearMatches.map((y) => Number.parseInt(y)).sort()
  const experienceYears = years.length >= 2 ? Math.max(0, years[years.length - 1] - years[0]) : 0

  // Score sections based on content quality
  const sections: Record<string, number> = {
    "Contact Info": /email|phone|linkedin|contact/.test(lowerText) ? 90 : 40,
    Summary: /summary|objective|professional|profile/.test(lowerText) ? 85 : 50,
    Experience: hasExperience ? 85 : 40,
    Education: hasEducation ? 85 : 40,
    Skills: foundSkills.length > 0 ? 85 : 40,
    Projects: hasProjects ? 80 : 30,
  }

  return {
    foundSkills,
    missingSkills,
    skillMatchPercentage,
    keywordDensity,
    hasExperience,
    hasEducation,
    hasProjects,
    hasCertifications,
    experienceYears,
    sections,
  }
}

export function calculateATSScore(analysis: ReturnType<typeof analyzeResumeContent>): number {
  let score = 0

  // Skills match - 40% weight (most important)
  const skillScore = (analysis.skillMatchPercentage / 100) * 40
  score += skillScore

  // Section completeness - 25% weight
  const sectionScores = Object.values(analysis.sections)
  const avgSectionScore = sectionScores.reduce((a, b) => a + b, 0) / sectionScores.length
  const sectionScore = (avgSectionScore / 100) * 25
  score += sectionScore

  // Keyword density - 15% weight
  const keywordScore = Math.min(analysis.keywordDensity / 2, 15)
  score += keywordScore

  // Experience - 10% weight
  const experienceScore = Math.min((analysis.experienceYears / 10) * 10, 10)
  score += experienceScore

  // Certifications - 5% weight
  const certScore = analysis.hasCertifications ? 5 : 0
  score += certScore

  // Projects - 5% weight
  const projectScore = analysis.hasProjects ? 5 : 0
  score += projectScore

  return Math.min(Math.round(score), 100)
}
