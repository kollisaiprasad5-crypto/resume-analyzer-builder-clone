#!/usr/bin/env python3
"""
ATS Resume Analysis - Complete Dataset Analysis Notebook
This script provides comprehensive analysis of resume and job description datasets
for ATS optimization and machine learning model training.
"""

import pandas as pd
import numpy as np
import json
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor, RandomForestClassifier
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.metrics import mean_squared_error, accuracy_score, classification_report
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.feature_extraction.text import TfidfVectorizer
import warnings
warnings.filterwarnings('ignore')

# Set style for better plots
plt.style.use('seaborn-v0_8')
sns.set_palette("husl")

def load_datasets():
    """Load and parse the JSON datasets"""
    print("Loading datasets...")
    
    # Load resume dataset
    with open('datasets/resume_training_dataset.json', 'r') as f:
        resume_data = json.load(f)
    
    # Load job descriptions dataset
    with open('datasets/job_descriptions_dataset.json', 'r') as f:
        job_data = json.load(f)
    
    print(f"Loaded {len(resume_data['resumes'])} resumes")
    print(f"Loaded {len(job_data['job_postings'])} job postings")
    
    return resume_data, job_data

def create_resume_dataframe(resume_data):
    """Convert resume JSON data to pandas DataFrame"""
    print("Creating resume DataFrame...")
    
    resumes = []
    for resume in resume_data['resumes']:
        row = {
            'id': resume['id'],
            'name': resume['parsed_sections']['contact_info']['name'],
            'title': resume['parsed_sections']['contact_info']['title'],
            'location': resume['parsed_sections']['contact_info']['location'],
            'industry': resume['industry'],
            'experience_level': resume['experience_level'],
            'overall_ats_score': resume['ats_analysis']['overall_score'],
            'contact_score': resume['ats_analysis']['section_scores']['contact_info'],
            'summary_score': resume['ats_analysis']['section_scores']['summary'],
            'experience_score': resume['ats_analysis']['section_scores']['experience'],
            'education_score': resume['ats_analysis']['section_scores']['education'],
            'skills_score': resume['ats_analysis']['section_scores']['skills'],
            'keyword_density': resume['ats_analysis']['keyword_density'],
            'quantified_achievements': resume['ats_analysis']['quantified_achievements'],
            'action_verbs_count': resume['ats_analysis']['action_verbs_count'],
            'formatting_score': resume['ats_analysis']['formatting_score'],
            'readability_score': resume['ats_analysis']['readability_score'],
            'total_applications': resume['job_application_success']['total_applications'],
            'responses_received': resume['job_application_success']['responses_received'],
            'interviews_conducted': resume['job_application_success']['interviews_conducted'],
            'offers_received': resume['job_application_success']['offers_received'],
            'response_rate': resume['job_application_success']['response_rate'],
            'interview_rate': resume['job_application_success']['interview_rate'],
            'offer_rate': resume['job_application_success']['offer_rate'],
            'average_salary_offered': resume['job_application_success']['average_salary_offered'],
            'skills_count': len(resume['parsed_sections']['skills']),
            'summary_length': len(resume['parsed_sections']['summary']),
        }
        resumes.append(row)
    
    df = pd.DataFrame(resumes)
    print(f"Created DataFrame with {len(df)} rows and {len(df.columns)} columns")
    return df

def create_job_dataframe(job_data):
    """Convert job JSON data to pandas DataFrame"""
    print("Creating job DataFrame...")
    
    jobs = []
    for job in job_data['job_postings']:
        row = {
            'id': job['id'],
            'title': job['title'],
            'company': job['company'],
            'location': job['location'],
            'industry': job['industry'],
            'company_size': job['company_size'],
            'ats_system': job['ats_system'],
            'job_type': job['job_type'],
            'remote_option': job['remote_option'],
            'salary_min': job['salary_range']['min'],
            'salary_max': job['salary_range']['max'],
            'salary_avg': (job['salary_range']['min'] + job['salary_range']['max']) / 2,
            'applications_received': job['hiring_metrics']['applications_received'],
            'initial_screenings': job['hiring_metrics']['initial_screenings'],
            'offers_extended': job['hiring_metrics']['offers_extended'],
            'offers_accepted': job['hiring_metrics']['offers_accepted'],
            'time_to_hire_days': job['hiring_metrics']['time_to_hire_days'],
            'application_to_screening_rate': job['hiring_metrics']['conversion_rates']['application_to_screening'],
            'offer_acceptance_rate': job['hiring_metrics']['conversion_rates']['offer_to_acceptance'],
            'keyword_strictness': job['ats_requirements']['keyword_matching_strictness'],
            'min_keyword_matches': job['ats_requirements']['minimum_keyword_matches'],
            'experience_weight': job['ats_requirements']['scoring_weights']['experience_match'],
            'skills_weight': job['ats_requirements']['scoring_weights']['skills_match'],
            'required_skills_count': len(job['required_skills']),
            'nice_to_have_skills_count': len(job['nice_to_have_skills']),
            'total_skills_count': len(job['required_skills']) + len(job['nice_to_have_skills']),
        }
        jobs.append(row)
    
    df = pd.DataFrame(jobs)
    print(f"Created DataFrame with {len(df)} rows and {len(df.columns)} columns")
    return df

def exploratory_data_analysis(resume_df, job_df):
    """Perform comprehensive EDA on both datasets"""
    print("\n" + "="*50)
    print("EXPLORATORY DATA ANALYSIS")
    print("="*50)
    
    # Resume Dataset Analysis
    print("\n📊 RESUME DATASET ANALYSIS")
    print("-" * 30)
    
    print(f"Dataset Shape: {resume_df.shape}")
    print(f"Missing Values: {resume_df.isnull().sum().sum()}")
    
    print("\n🎯 ATS Score Statistics:")
    print(resume_df['overall_ats_score'].describe())
    
    print("\n📈 Success Rate Statistics:")
    print("Response Rate:", resume_df['response_rate'].describe())
    print("Interview Rate:", resume_df['interview_rate'].describe())
    print("Offer Rate:", resume_df['offer_rate'].describe())
    
    print("\n🏭 Industry Distribution:")
    print(resume_df['industry'].value_counts())
    
    print("\n📊 Experience Level Distribution:")
    print(resume_df['experience_level'].value_counts())
    
    # Job Dataset Analysis
    print("\n💼 JOB DATASET ANALYSIS")
    print("-" * 30)
    
    print(f"Dataset Shape: {job_df.shape}")
    print(f"Missing Values: {job_df.isnull().sum().sum()}")
    
    print("\n💰 Salary Statistics:")
    print(job_df['salary_avg'].describe())
    
    print("\n🏢 Company Size Distribution:")
    print(job_df['company_size'].value_counts())
    
    print("\n🤖 ATS System Distribution:")
    print(job_df['ats_system'].value_counts())
    
    print("\n🌐 Remote Option Distribution:")
    print(job_df['remote_option'].value_counts())

def create_visualizations(resume_df, job_df):
    """Create comprehensive visualizations"""
    print("\n📈 Creating visualizations...")
    
    # Set up the plotting area
    fig = plt.figure(figsize=(20, 24))
    
    # 1. ATS Score Distribution
    plt.subplot(4, 3, 1)
    plt.hist(resume_df['overall_ats_score'], bins=20, alpha=0.7, color='skyblue', edgecolor='black')
    plt.title('Distribution of ATS Scores', fontsize=14, fontweight='bold')
    plt.xlabel('ATS Score')
    plt.ylabel('Frequency')
    plt.grid(True, alpha=0.3)
    
    # 2. Success Rates by Industry
    plt.subplot(4, 3, 2)
    industry_success = resume_df.groupby('industry')['response_rate'].mean().sort_values(ascending=False)
    industry_success.plot(kind='bar', color='lightcoral')
    plt.title('Average Response Rate by Industry', fontsize=14, fontweight='bold')
    plt.xlabel('Industry')
    plt.ylabel('Response Rate')
    plt.xticks(rotation=45)
    plt.grid(True, alpha=0.3)
    
    # 3. ATS Score vs Response Rate
    plt.subplot(4, 3, 3)
    plt.scatter(resume_df['overall_ats_score'], resume_df['response_rate'], alpha=0.6, color='green')
    plt.title('ATS Score vs Response Rate', fontsize=14, fontweight='bold')
    plt.xlabel('ATS Score')
    plt.ylabel('Response Rate')
    plt.grid(True, alpha=0.3)
    
    # 4. Experience Level Distribution
    plt.subplot(4, 3, 4)
    resume_df['experience_level'].value_counts().plot(kind='pie', autopct='%1.1f%%', startangle=90)
    plt.title('Experience Level Distribution', fontsize=14, fontweight='bold')
    plt.ylabel('')
    
    # 5. Salary Distribution by Industry
    plt.subplot(4, 3, 5)
    job_df.boxplot(column='salary_avg', by='industry', ax=plt.gca())
    plt.title('Salary Distribution by Industry', fontsize=14, fontweight='bold')
    plt.xlabel('Industry')
    plt.ylabel('Average Salary')
    plt.xticks(rotation=45)
    plt.suptitle('')
    
    # 6. ATS System Performance
    plt.subplot(4, 3, 6)
    ats_performance = job_df.groupby('ats_system')['application_to_screening_rate'].mean().sort_values(ascending=False)
    ats_performance.plot(kind='bar', color='orange')
    plt.title('ATS System Screening Rates', fontsize=14, fontweight='bold')
    plt.xlabel('ATS System')
    plt.ylabel('Application to Screening Rate')
    plt.xticks(rotation=45)
    plt.grid(True, alpha=0.3)
    
    # 7. Skills Count vs ATS Score
    plt.subplot(4, 3, 7)
    plt.scatter(resume_df['skills_count'], resume_df['overall_ats_score'], alpha=0.6, color='purple')
    plt.title('Skills Count vs ATS Score', fontsize=14, fontweight='bold')
    plt.xlabel('Number of Skills')
    plt.ylabel('ATS Score')
    plt.grid(True, alpha=0.3)
    
    # 8. Quantified Achievements Impact
    plt.subplot(4, 3, 8)
    plt.scatter(resume_df['quantified_achievements'], resume_df['offer_rate'], alpha=0.6, color='red')
    plt.title('Quantified Achievements vs Offer Rate', fontsize=14, fontweight='bold')
    plt.xlabel('Number of Quantified Achievements')
    plt.ylabel('Offer Rate')
    plt.grid(True, alpha=0.3)
    
    # 9. Remote Work vs Salary
    plt.subplot(4, 3, 9)
    remote_salary = job_df.groupby('remote_option')['salary_avg'].mean()
    remote_salary.plot(kind='bar', color='teal')
    plt.title('Average Salary by Remote Option', fontsize=14, fontweight='bold')
    plt.xlabel('Remote Option')
    plt.ylabel('Average Salary')
    plt.xticks(rotation=0)
    plt.grid(True, alpha=0.3)
    
    # 10. Section Scores Correlation Heatmap
    plt.subplot(4, 3, 10)
    score_columns = ['contact_score', 'summary_score', 'experience_score', 'education_score', 'skills_score']
    correlation_matrix = resume_df[score_columns].corr()
    sns.heatmap(correlation_matrix, annot=True, cmap='coolwarm', center=0, square=True)
    plt.title('Section Scores Correlation', fontsize=14, fontweight='bold')
    
    # 11. Time to Hire by Industry
    plt.subplot(4, 3, 11)
    hire_time = job_df.groupby('industry')['time_to_hire_days'].mean().sort_values()
    hire_time.plot(kind='barh', color='gold')
    plt.title('Average Time to Hire by Industry', fontsize=14, fontweight='bold')
    plt.xlabel('Days')
    plt.ylabel('Industry')
    plt.grid(True, alpha=0.3)
    
    # 12. Success Rate by Experience Level
    plt.subplot(4, 3, 12)
    exp_success = resume_df.groupby('experience_level')[['response_rate', 'interview_rate', 'offer_rate']].mean()
    exp_success.plot(kind='bar', ax=plt.gca())
    plt.title('Success Rates by Experience Level', fontsize=14, fontweight='bold')
    plt.xlabel('Experience Level')
    plt.ylabel('Rate')
    plt.xticks(rotation=45)
    plt.legend(['Response Rate', 'Interview Rate', 'Offer Rate'])
    plt.grid(True, alpha=0.3)
    
    plt.tight_layout()
    plt.savefig('ats_analysis_comprehensive.png', dpi=300, bbox_inches='tight')
    plt.show()
    
    print("✅ Visualizations created and saved as 'ats_analysis_comprehensive.png'")

def correlation_analysis(resume_df):
    """Analyze correlations between different factors"""
    print("\n🔗 CORRELATION ANALYSIS")
    print("-" * 30)
    
    # Key metrics for correlation
    key_metrics = [
        'overall_ats_score', 'keyword_density', 'quantified_achievements', 
        'action_verbs_count', 'skills_count', 'response_rate', 
        'interview_rate', 'offer_rate', 'average_salary_offered'
    ]
    
    correlation_matrix = resume_df[key_metrics].corr()
    
    print("Top Positive Correlations with Response Rate:")
    response_corr = correlation_matrix['response_rate'].sort_values(ascending=False)
    for metric, corr in response_corr.items():
        if metric != 'response_rate' and corr > 0.1:
            print(f"  {metric}: {corr:.3f}")
    
    print("\nTop Positive Correlations with ATS Score:")
    ats_corr = correlation_matrix['overall_ats_score'].sort_values(ascending=False)
    for metric, corr in ats_corr.items():
        if metric != 'overall_ats_score' and corr > 0.1:
            print(f"  {metric}: {corr:.3f}")
    
    return correlation_matrix

def build_prediction_models(resume_df):
    """Build and evaluate machine learning models"""
    print("\n🤖 MACHINE LEARNING MODELS")
    print("-" * 30)
    
    # Prepare features for modeling
    feature_columns = [
        'overall_ats_score', 'keyword_density', 'quantified_achievements',
        'action_verbs_count', 'skills_count', 'formatting_score', 'readability_score'
    ]
    
    # Encode categorical variables
    le_industry = LabelEncoder()
    le_experience = LabelEncoder()
    
    resume_df_model = resume_df.copy()
    resume_df_model['industry_encoded'] = le_industry.fit_transform(resume_df_model['industry'])
    resume_df_model['experience_encoded'] = le_experience.fit_transform(resume_df_model['experience_level'])
    
    feature_columns.extend(['industry_encoded', 'experience_encoded'])
    
    X = resume_df_model[feature_columns]
    
    # Model 1: Predict Response Rate
    print("\n📊 Model 1: Response Rate Prediction")
    y_response = resume_df_model['response_rate']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y_response, test_size=0.2, random_state=42)
    
    # Random Forest Regressor
    rf_response = RandomForestRegressor(n_estimators=100, random_state=42)
    rf_response.fit(X_train, y_train)
    y_pred_response = rf_response.predict(X_test)
    
    rmse_response = np.sqrt(mean_squared_error(y_test, y_pred_response))
    print(f"Response Rate RMSE: {rmse_response:.4f}")
    
    # Feature importance
    feature_importance_response = pd.DataFrame({
        'feature': feature_columns,
        'importance': rf_response.feature_importances_
    }).sort_values('importance', ascending=False)
    
    print("Top 5 Features for Response Rate:")
    for _, row in feature_importance_response.head().iterrows():
        print(f"  {row['feature']}: {row['importance']:.4f}")
    
    # Model 2: Predict Interview Success (Binary Classification)
    print("\n📊 Model 2: Interview Success Prediction")
    resume_df_model['interview_success'] = (resume_df_model['interview_rate'] > resume_df_model['interview_rate'].median()).astype(int)
    y_interview = resume_df_model['interview_success']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y_interview, test_size=0.2, random_state=42)
    
    # Random Forest Classifier
    rf_interview = RandomForestClassifier(n_estimators=100, random_state=42)
    rf_interview.fit(X_train, y_train)
    y_pred_interview = rf_interview.predict(X_test)
    
    accuracy_interview = accuracy_score(y_test, y_pred_interview)
    print(f"Interview Success Accuracy: {accuracy_interview:.4f}")
    
    # Model 3: Predict ATS Score
    print("\n📊 Model 3: ATS Score Prediction")
    y_ats = resume_df_model['overall_ats_score']
    
    # Use different features (excluding ATS score itself)
    ats_features = [col for col in feature_columns if col != 'overall_ats_score']
    X_ats = resume_df_model[ats_features]
    
    X_train, X_test, y_train, y_test = train_test_split(X_ats, y_ats, test_size=0.2, random_state=42)
    
    rf_ats = RandomForestRegressor(n_estimators=100, random_state=42)
    rf_ats.fit(X_train, y_train)
    y_pred_ats = rf_ats.predict(X_test)
    
    rmse_ats = np.sqrt(mean_squared_error(y_test, y_pred_ats))
    print(f"ATS Score RMSE: {rmse_ats:.4f}")
    
    return {
        'response_model': rf_response,
        'interview_model': rf_interview,
        'ats_model': rf_ats,
        'feature_importance_response': feature_importance_response,
        'encoders': {'industry': le_industry, 'experience': le_experience}
    }

def generate_insights_and_recommendations(resume_df, job_df, correlation_matrix):
    """Generate actionable insights and recommendations"""
    print("\n💡 KEY INSIGHTS AND RECOMMENDATIONS")
    print("=" * 50)
    
    # ATS Score Insights
    high_ats_resumes = resume_df[resume_df['overall_ats_score'] >= 90]
    low_ats_resumes = resume_df[resume_df['overall_ats_score'] < 70]
    
    print("\n🎯 ATS OPTIMIZATION INSIGHTS:")
    print(f"• High ATS Score Resumes (90+): {len(high_ats_resumes)} ({len(high_ats_resumes)/len(resume_df)*100:.1f}%)")
    print(f"• Low ATS Score Resumes (<70): {len(low_ats_resumes)} ({len(low_ats_resumes)/len(resume_df)*100:.1f}%)")
    
    print(f"\n📈 Success Rate Comparison:")
    print(f"• High ATS Score Response Rate: {high_ats_resumes['response_rate'].mean():.3f}")
    print(f"• Low ATS Score Response Rate: {low_ats_resumes['response_rate'].mean():.3f}")
    print(f"• Improvement Potential: {(high_ats_resumes['response_rate'].mean() - low_ats_resumes['response_rate'].mean())*100:.1f} percentage points")
    
    # Skills Analysis
    avg_skills_high_ats = high_ats_resumes['skills_count'].mean()
    avg_skills_low_ats = low_ats_resumes['skills_count'].mean()
    
    print(f"\n🛠️ SKILLS RECOMMENDATIONS:")
    print(f"• Average skills in high ATS resumes: {avg_skills_high_ats:.1f}")
    print(f"• Average skills in low ATS resumes: {avg_skills_low_ats:.1f}")
    print(f"• Recommended minimum skills: {int(avg_skills_high_ats)}")
    
    # Quantified Achievements
    avg_achievements_high = high_ats_resumes['quantified_achievements'].mean()
    avg_achievements_low = low_ats_resumes['quantified_achievements'].mean()
    
    print(f"\n📊 QUANTIFIED ACHIEVEMENTS:")
    print(f"• High ATS resumes average: {avg_achievements_high:.1f} quantified achievements")
    print(f"• Low ATS resumes average: {avg_achievements_low:.1f} quantified achievements")
    print(f"• Recommended minimum: {int(avg_achievements_high)} quantified achievements")
    
    # Industry-specific insights
    print(f"\n🏭 INDUSTRY-SPECIFIC INSIGHTS:")
    industry_stats = resume_df.groupby('industry').agg({
        'overall_ats_score': 'mean',
        'response_rate': 'mean',
        'average_salary_offered': 'mean'
    }).round(2)
    
    best_industry = industry_stats['response_rate'].idxmax()
    print(f"• Best performing industry: {best_industry}")
    print(f"  - Average ATS Score: {industry_stats.loc[best_industry, 'overall_ats_score']}")
    print(f"  - Average Response Rate: {industry_stats.loc[best_industry, 'response_rate']}")
    print(f"  - Average Salary: ${industry_stats.loc[best_industry, 'average_salary_offered']:,.0f}")
    
    # Job Market Insights
    print(f"\n💼   'average_salary_offered']:,.0f}")
    
    # Job Market Insights
    print(f"\n💼 JOB MARKET INSIGHTS:")
    
    # ATS System Analysis
    ats_difficulty = job_df.groupby('ats_system')['application_to_screening_rate'].mean().sort_values()
    easiest_ats = ats_difficulty.idxmax()
    hardest_ats = ats_difficulty.idxmin()
    
    print(f"• Easiest ATS System: {easiest_ats} ({ats_difficulty[easiest_ats]:.3f} screening rate)")
    print(f"• Hardest ATS System: {hardest_ats} ({ats_difficulty[hardest_ats]:.3f} screening rate)")
    
    # Salary vs Remote Work
    remote_salary_analysis = job_df.groupby('remote_option')['salary_avg'].mean()
    print(f"\n🏠 REMOTE WORK IMPACT:")
    for option, salary in remote_salary_analysis.items():
        print(f"• {option}: ${salary:,.0f} average salary")
    
    # Time to Hire Analysis
    fastest_industry = job_df.groupby('industry')['time_to_hire_days'].mean().idxmin()
    slowest_industry = job_df.groupby('industry')['time_to_hire_days'].mean().idxmax()
    
    print(f"\n⏱️ HIRING SPEED:")
    print(f"• Fastest hiring industry: {fastest_industry}")
    print(f"• Slowest hiring industry: {slowest_industry}")
    
    print(f"\n🎯 TOP RECOMMENDATIONS:")
    print("1. Maintain ATS score above 90 for optimal response rates")
    print(f"2. Include at least {int(avg_achievements_high)} quantified achievements")
    print(f"3. List {int(avg_skills_high_ats)}+ relevant skills")
    print("4. Focus on formatting and readability scores")
    print("5. Tailor applications to specific ATS systems")
    print(f"6. Consider {best_industry} industry for highest success rates")

def export_analysis_results(resume_df, job_df, models, correlation_matrix):
    """Export analysis results to files"""
    print("\n💾 EXPORTING ANALYSIS RESULTS")
    print("-" * 30)
    
    # Export summary statistics
    summary_stats = {
        'resume_dataset': {
            'total_resumes': len(resume_df),
            'avg_ats_score': resume_df['overall_ats_score'].mean(),
            'avg_response_rate': resume_df['response_rate'].mean(),
            'avg_interview_rate': resume_df['interview_rate'].mean(),
            'avg_offer_rate': resume_df['offer_rate'].mean(),
        },
        'job_dataset': {
            'total_jobs': len(job_df),
            'avg_salary': job_df['salary_avg'].mean(),
            'avg_applications': job_df['applications_received'].mean(),
            'avg_time_to_hire': job_df['time_to_hire_days'].mean(),
        }
    }
    
    with open('analysis_summary.json', 'w') as f:
        json.dump(summary_stats, f, indent=2)
    
    # Export correlation matrix
    correlation_matrix.to_csv('correlation_matrix.csv')
    
    # Export feature importance
    models['feature_importance_response'].to_csv('feature_importance.csv', index=False)
    
    print("✅ Exported files:")
    print("  - analysis_summary.json")
    print("  - correlation_matrix.csv")
    print("  - feature_importance.csv")

def main():
    """Main analysis function"""
    print("🚀 ATS RESUME ANALYSIS - COMPREHENSIVE DATASET ANALYSIS")
    print("=" * 60)
    
    try:
        # Load datasets
        resume_data, job_data = load_datasets()
        
        # Create DataFrames
        resume_df = create_resume_dataframe(resume_data)
        job_df = create_job_dataframe(job_data)
        
        # Perform EDA
        exploratory_data_analysis(resume_df, job_df)
        
        # Create visualizations
        create_visualizations(resume_df, job_df)
        
        # Correlation analysis
        correlation_matrix = correlation_analysis(resume_df)
        
        # Build ML models
        models = build_prediction_models(resume_df)
        
        # Generate insights
        generate_insights_and_recommendations(resume_df, job_df, correlation_matrix)
        
        # Export results
        export_analysis_results(resume_df, job_df, models, correlation_matrix)
        
        print("\n🎉 ANALYSIS COMPLETE!")
        print("=" * 60)
        
        return resume_df, job_df, models
        
    except Exception as e:
        print(f"❌ Error during analysis: {str(e)}")
        return None, None, None

if __name__ == "__main__":
    resume_df, job_df, models = main()
