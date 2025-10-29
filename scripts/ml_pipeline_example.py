"""
Example ML Pipeline for ATS Resume Analysis
This shows what a real implementation would look like
"""

import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.ensemble import RandomForestClassifier
from transformers import BertTokenizer, BertModel
import torch
import spacy
import re

class ATSResumeAnalyzer:
    def __init__(self):
        self.tfidf_vectorizer = TfidfVectorizer(max_features=5000, stop_words='english')
        self.bert_tokenizer = BertTokenizer.from_pretrained('bert-base-uncased')
        self.bert_model = BertModel.from_pretrained('bert-base-uncased')
        self.nlp = spacy.load('en_core_web_sm')
        
        # These would be loaded from trained models
        self.section_classifier = None
        self.ats_score_model = None
        self.keyword_extractor = None
    
    def preprocess_resume(self, resume_text):
        """
        Clean and preprocess resume text
        """
        # Remove extra whitespace and normalize
        text = re.sub(r'\s+', ' ', resume_text)
        text = text.strip()
        
        # Remove special characters but keep important punctuation
        text = re.sub(r'[^\w\s\.\,\-\@$$$$]', '', text)
        
        return text
    
    def extract_sections(self, resume_text):
        """
        Use NLP to identify and extract resume sections
        """
        doc = self.nlp(resume_text)
        
        sections = {
            'contact': '',
            'summary': '',
            'experience': '',
            'education': '',
            'skills': ''
        }
        
        # Section headers to look for
        section_patterns = {
            'contact': r'(contact|personal|information)',
            'summary': r'(summary|objective|profile)',
            'experience': r'(experience|work|employment|career)',
            'education': r'(education|academic|qualifications)',
            'skills': r'(skills|competencies|technical|abilities)'
        }
        
        # This would use a trained classifier in production
        # For now, using pattern matching as example
        
        return sections
    
    def calculate_ats_score(self, resume_sections, job_keywords=None):
        """
        Calculate ATS compatibility score using multiple factors
        """
        scores = {}
        
        # Contact Information Score (0-100)
        contact_score = self._score_contact_section(resume_sections['contact'])
        scores['contact'] = contact_score
        
        # Summary Score
        summary_score = self._score_summary_section(resume_sections['summary'])
        scores['summary'] = summary_score
        
        # Experience Score
        experience_score = self._score_experience_section(resume_sections['experience'])
        scores['experience'] = experience_score
        
        # Education Score
        education_score = self._score_education_section(resume_sections['education'])
        scores['education'] = education_score
        
        # Skills Score
        skills_score = self._score_skills_section(resume_sections['skills'])
        scores['skills'] = skills_score
        
        # Overall weighted score
        weights = {
            'contact': 0.15,
            'summary': 0.20,
            'experience': 0.35,
            'education': 0.15,
            'skills': 0.15
        }
        
        overall_score = sum(scores[section] * weights[section] for section in scores)
        
        return {
            'overall_score': round(overall_score, 1),
            'section_scores': scores
        }
    
    def extract_keywords(self, text, top_n=20):
        """
        Extract important keywords using TF-IDF and BERT
        """
        # TF-IDF approach
        tfidf_matrix = self.tfidf_vectorizer.fit_transform([text])
        feature_names = self.tfidf_vectorizer.get_feature_names_out()
        tfidf_scores = tfidf_matrix.toarray()[0]
        
        # Get top keywords by TF-IDF score
        keyword_scores = list(zip(feature_names, tfidf_scores))
        keyword_scores.sort(key=lambda x: x[1], reverse=True)
        
        top_keywords = [kw[0] for kw in keyword_scores[:top_n]]
        
        return top_keywords
    
    def generate_recommendations(self, scores, keywords):
        """
        Generate personalized improvement recommendations
        """
        recommendations = []
        
        # Score-based recommendations
        if scores['section_scores']['contact'] < 80:
            recommendations.append("Add complete contact information including phone, email, and location")
        
        if scores['section_scores']['summary'] < 75:
            recommendations.append("Strengthen your professional summary with quantified achievements")
        
        if scores['section_scores']['experience'] < 80:
            recommendations.append("Use more action verbs and quantify your accomplishments")
        
        if scores['section_scores']['skills'] < 75:
            recommendations.append("Add more relevant technical and soft skills")
        
        # Keyword-based recommendations
        if len(keywords) < 15:
            recommendations.append("Include more industry-specific keywords")
        
        return recommendations
    
    def _score_contact_section(self, contact_text):
        """Score contact information completeness"""
        score = 0
        
        # Check for email
        if re.search(r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b', contact_text):
            score += 30
        
        # Check for phone
        if re.search(r'\b\d{3}[-.]?\d{3}[-.]?\d{4}\b', contact_text):
            score += 25
        
        # Check for location
        if re.search(r'\b[A-Z][a-z]+,\s*[A-Z]{2}\b', contact_text):
            score += 25
        
        # Check for LinkedIn
        if 'linkedin' in contact_text.lower():
            score += 20
        
        return min(score, 100)
    
    def _score_summary_section(self, summary_text):
        """Score professional summary quality"""
        if not summary_text or len(summary_text.strip()) < 50:
            return 30
        
        score = 50  # Base score for having a summary
        
        # Check for quantified achievements
        if re.search(r'\d+%|\d+\+|\$\d+', summary_text):
            score += 25
        
        # Check for action words
        action_words = ['managed', 'led', 'developed', 'created', 'improved', 'increased']
        if any(word in summary_text.lower() for word in action_words):
            score += 25
        
        return min(score, 100)
    
    def _score_experience_section(self, experience_text):
        """Score work experience section"""
        if not experience_text:
            return 20
        
        score = 40  # Base score
        
        # Check for quantified achievements
        numbers = len(re.findall(r'\d+%|\d+\+|\$\d+', experience_text))
        score += min(numbers * 10, 30)
        
        # Check for action verbs
        action_verbs = ['achieved', 'managed', 'led', 'developed', 'implemented']
        verb_count = sum(1 for verb in action_verbs if verb in experience_text.lower())
        score += min(verb_count * 5, 30)
        
        return min(score, 100)
    
    def _score_education_section(self, education_text):
        """Score education section"""
        if not education_text:
            return 50  # Not always required
        
        score = 70  # Base score for having education
        
        # Check for degree
        if any(degree in education_text.lower() for degree in ['bachelor', 'master', 'phd', 'degree']):
            score += 15
        
        # Check for GPA (if recent graduate)
        if re.search(r'gpa|grade', education_text.lower()):
            score += 15
        
        return min(score, 100)
    
    def _score_skills_section(self, skills_text):
        """Score skills section"""
        if not skills_text:
            return 30
        
        # Count number of skills mentioned
        skills_count = len(skills_text.split(',')) if ',' in skills_text else len(skills_text.split())
        
        if skills_count < 5:
            return 40
        elif skills_count < 10:
            return 70
        else:
            return 90

# Example usage and training data structure
def load_training_data():
    """
    Example of what training data would look like
    """
    training_data = {
        'resumes': [
            {
                'id': 1,
                'text': 'John Doe\njohn@email.com\n(555) 123-4567\nSoftware Engineer with 5+ years...',
                'ats_score': 85,
                'hired': True,
                'industry': 'technology'
            },
            # ... thousands more examples
        ],
        'job_descriptions': [
            {
                'id': 1,
                'title': 'Software Engineer',
                'description': 'We are looking for a skilled software engineer...',
                'required_skills': ['Python', 'JavaScript', 'SQL'],
                'company_ats': 'Workday'
            },
            # ... thousands more examples
        ]
    }
    
    return training_data

def train_models():
    """
    Example of how models would be trained
    """
    data = load_training_data()
    
    # Train section classifier
    # Train ATS score predictor
    # Train keyword extractor
    # Train recommendation engine
    
    print("Models trained and saved")

if __name__ == "__main__":
    # Example usage
    analyzer = ATSResumeAnalyzer()
    
    sample_resume = """
    John Doe
    john.doe@email.com
    (555) 123-4567
    New York, NY
    
    Professional Summary:
    Experienced software engineer with 5+ years developing web applications.
    Increased team productivity by 30% through process improvements.
    
    Experience:
    Software Engineer - Tech Corp (2019-2024)
    - Developed 15+ web applications using React and Node.js
    - Led team of 4 developers on major project
    - Reduced bug reports by 40% through improved testing
    
    Education:
    Bachelor of Science in Computer Science
    University of Technology (2015-2019)
    
    Skills:
    JavaScript, Python, React, Node.js, SQL, AWS, Git
    """
    
    # Process resume
    sections = analyzer.extract_sections(sample_resume)
    scores = analyzer.calculate_ats_score(sections)
    keywords = analyzer.extract_keywords(sample_resume)
    recommendations = analyzer.generate_recommendations(scores, keywords)
    
    print(f"ATS Score: {scores['overall_score']}")
    print(f"Keywords: {keywords[:10]}")
    print(f"Recommendations: {recommendations}")
