# ATS Resume Analysis Dataset

## 📋 Overview

This comprehensive dataset contains **1,000 resume samples** and **500 job postings** specifically designed for training machine learning models to optimize Applicant Tracking System (ATS) compatibility and improve job application success rates.

## 🎯 Purpose

The dataset enables researchers and developers to:
- Train ML models for ATS score prediction
- Analyze factors affecting job application success
- Build resume optimization tools
- Study hiring patterns and market trends
- Develop automated resume screening systems

## 📊 Dataset Structure

### Resume Training Dataset (`resume_training_dataset.json`)
- **1,000 resume samples** with complete text and parsed sections
- **ATS compatibility scores** (0-100) with section breakdowns
- **Job application success metrics** (response rates, interview rates, offer rates)
- **Industry classifications** and experience levels
- **Quantified achievements** and skills analysis

### Job Descriptions Dataset (`job_descriptions_dataset.json`)
- **500 job postings** across multiple industries
- **ATS system requirements** and parsing algorithms
- **Hiring metrics** and conversion rates
- **Salary ranges** and company information
- **Required/preferred skills** and qualifications

## 🔧 Getting Started

### Prerequisites
\`\`\`bash
pip install -r requirements.txt
\`\`\`

### Quick Start
\`\`\`python
# Load and analyze the datasets
from scripts.dataset_analysis_notebook import main
resume_df, job_df, models = main()

# Or preprocess the data
from scripts.data_preprocessing import ATSDataPreprocessor
preprocessor = ATSDataPreprocessor()
resume_df = preprocessor.preprocess_resume_data(resume_data)
\`\`\`

## 📈 Key Features

### Resume Features
- **Contact Information**: Name, email, phone, location, LinkedIn
- **ATS Scores**: Overall score + section scores (contact, summary, experience, education, skills)
- **Text Analysis**: Keyword density, quantified achievements, action verbs
- **Success Metrics**: Application response rates, interview rates, offer rates
- **Demographics**: Industry, experience level, location

### Job Posting Features
- **Company Information**: Size, industry, location
- **ATS Requirements**: System type, keyword matching strictness, scoring weights
- **Hiring Metrics**: Applications received, conversion rates, time to hire
- **Compensation**: Salary ranges, benefits
- **Requirements**: Skills, qualifications, experience needed

## 🤖 Machine Learning Applications

### Prediction Models
1. **ATS Score Prediction**: Predict resume ATS compatibility
2. **Success Rate Prediction**: Forecast application response rates
3. **Salary Prediction**: Estimate compensation based on skills/experience
4. **Job Matching**: Match resumes to relevant job postings

### Feature Engineering
- Text vectorization (TF-IDF, word embeddings)
- Categorical encoding (industry, experience level)
- Interaction features (skills × experience)
- Temporal features (application timing)

## 📊 Dataset Statistics

### Resume Dataset
- **Industries**: Technology (35%), Marketing (20%), Finance (15%), Healthcare (12%), Other (18%)
- **Experience Levels**: Entry (20%), Mid (40%), Senior (30%), Executive (10%)
- **Average ATS Score**: 82.5/100
- **Average Response Rate**: 45%

### Job Dataset
- **Industries**: Technology (40%), Marketing (16%), Finance (14%), Healthcare (12%), Other (18%)
- **ATS Systems**: Workday (30%), Greenhouse (20%), Lever (16%), iCIMS (14%), Other (20%)
- **Remote Options**: On-site (40%), Remote (30%), Hybrid (30%)
- **Average Applications**: 285 per job

## 🔍 Analysis Examples

### Correlation Analysis
\`\`\`python
# Analyze factors affecting success rates
correlation_matrix = resume_df[['overall_ats_score', 'response_rate', 
                               'skills_count', 'quantified_achievements']].corr()
\`\`\`

### Industry Insights
\`\`\`python
# Compare success rates by industry
industry_analysis = resume_df.groupby('industry').agg({
    'response_rate': 'mean',
    'interview_rate': 'mean',
    'average_salary_offered': 'mean'
})
\`\`\`

### ATS Optimization
\`\`\`python
# Identify high-performing resume characteristics
high_performers = resume_df[resume_df['overall_ats_score'] >= 90]
optimization_factors = high_performers[['skills_count', 'quantified_achievements', 
                                       'keyword_density']].mean()
\`\`\`

## 📁 File Structure

\`\`\`
datasets/
├── resume_training_dataset.json     # Main resume dataset
├── job_descriptions_dataset.json    # Job postings dataset
├── README.md                        # This file
└── requirements.txt                 # Python dependencies

scripts/
├── dataset_analysis_notebook.py     # Complete analysis pipeline
├── data_preprocessing.py            # Data cleaning and feature engineering
└── __init__.py
\`\`\`

## 🎯 Key Insights from Dataset

### Resume Optimization Factors
1. **ATS Score Impact**: Resumes with 90+ ATS scores have 2x higher response rates
2. **Skills Count**: Optimal range is 15-25 relevant skills
3. **Quantified Achievements**: Include 8+ measurable accomplishments
4. **Keyword Density**: Maintain 2.5-3.5% keyword density
5. **Formatting**: Clean, ATS-friendly formatting increases scores by 15%

### Industry Trends
1. **Technology**: Highest average salaries ($145K) and response rates (65%)
2. **Marketing**: Strong growth opportunities, 55% response rate
3. **Finance**: Competitive market, longer hiring cycles (45 days average)
4. **Healthcare**: Stable demand, emphasis on certifications

### ATS System Differences
1. **Workday**: Most strict keyword matching, advanced NLP parsing
2. **Greenhouse**: Balanced approach, good for diverse candidates
3. **Lever**: Skills-focused, favorable for technical roles
4. **iCIMS**: Traditional parsing, emphasis on experience matching

## 🚀 Usage Examples

### Basic Analysis
\`\`\`python
import pandas as pd
import json

# Load resume data
with open('datasets/resume_training_dataset.json', 'r') as f:
    resume_data = json.load(f)

# Extract key metrics
resumes = resume_data['resumes']
ats_scores = [r['ats_analysis']['overall_score'] for r in resumes]
response_rates = [r['job_application_success']['response_rate'] for r in resumes]

print(f"Average ATS Score: {np.mean(ats_scores):.1f}")
print(f"Average Response Rate: {np.mean(response_rates):.1%}")
\`\`\`

### Machine Learning Pipeline
\`\`\`python
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split

# Prepare features and target
features = ['overall_ats_score', 'skills_count', 'quantified_achievements']
X = resume_df[features]
y = resume_df['response_rate']

# Train model
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
model = RandomForestRegressor(n_estimators=100)
model.fit(X_train, y_train)

# Predict and evaluate
predictions = model.predict(X_test)
print(f"Model R² Score: {model.score(X_test, y_test):.3f}")
\`\`\`

## 📚 Research Applications

### Academic Research
- **Labor Economics**: Job market efficiency and matching
- **Natural Language Processing**: Resume parsing and analysis
- **Machine Learning**: Predictive modeling for hiring outcomes
- **Human Resources**: Bias detection and fair hiring practices

### Industry Applications
- **Resume Optimization Tools**: Help job seekers improve ATS scores
- **Recruiting Software**: Enhance candidate screening algorithms
- **Career Services**: Data-driven career counseling
- **HR Analytics**: Optimize hiring processes and reduce bias

## 🤝 Contributing

We welcome contributions to improve the dataset:
1. **Data Quality**: Report inconsistencies or errors
2. **Feature Requests**: Suggest additional data points
3. **Analysis Examples**: Share interesting findings
4. **Documentation**: Improve usage examples

## 📄 License

This dataset is provided for research and educational purposes. Please cite this work if used in academic research.

## 📞 Support

For questions or issues:
- Create an issue in the repository
- Contact the development team
- Check the documentation for common solutions

## 🔄 Version History

- **v2.0** (Current): Enhanced feature engineering, expanded job dataset
- **v1.5**: Added ATS system analysis, improved text processing
- **v1.0**: Initial release with basic resume and job data

---

**Happy Analyzing! 🚀**

This dataset represents a comprehensive resource for understanding and optimizing the job application process in the modern ATS-driven hiring landscape.
