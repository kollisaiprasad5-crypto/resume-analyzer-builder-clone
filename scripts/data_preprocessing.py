#!/usr/bin/env python3
"""
Data Preprocessing Module for ATS Resume Analysis
This module handles data cleaning, feature engineering, and preparation
for machine learning models in the ATS optimization system.
"""

import pandas as pd
import numpy as np
import json
import re
from sklearn.preprocessing import StandardScaler, LabelEncoder, MinMaxScaler
from sklearn.feature_extraction.text import TfidfVectorizer, CountVectorizer
import nltk
from nltk.corpus import stopwords
from nltk.tokenize import word_tokenize
from nltk.stem import PorterStemmer
import warnings
warnings.filterwarnings('ignore')

# Download required NLTK data
try:
    nltk.data.find('tokenizers/punkt')
except LookupError:
    nltk.download('punkt')

try:
    nltk.data.find('corpora/stopwords')
except LookupError:
    nltk.download('stopwords')

class ATSDataPreprocessor:
    """
    Comprehensive data preprocessing class for ATS resume analysis
    """
    
    def __init__(self):
        self.scalers = {}
        self.encoders = {}
        self.vectorizers = {}
        self.stemmer = PorterStemmer()
        self.stop_words = set(stopwords.words('english'))
        
    def load_raw_data(self, resume_path, job_path):
        """Load raw JSON data from files"""
        print("Loading raw data...")
        
        with open(resume_path, 'r') as f:
            resume_data = json.load(f)
        
        with open(job_path, 'r') as f:
            job_data = json.load(f)
            
        return resume_data, job_data
    
    def clean_text(self, text):
        """Clean and normalize text data"""
        if pd.isna(text) or text == "":
            return ""
        
        # Convert to lowercase
        text = str(text).lower()
        
        # Remove special characters and digits
        text = re.sub(r'[^a-zA-Z\s]', ' ', text)
        
        # Remove extra whitespace
        text = re.sub(r'\s+', ' ', text).strip()
        
        # Tokenize and remove stopwords
        tokens = word_tokenize(text)
        tokens = [self.stemmer.stem(token) for token in tokens if token not in self.stop_words]
        
        return ' '.join(tokens)
    
    def extract_resume_features(self, resume_data):
        """Extract and engineer features from resume data"""
        print("Extracting resume features...")
        
        features = []
        
        for resume in resume_data['resumes']:
            # Basic information
            feature_dict = {
                'id': resume['id'],
                'industry': resume['industry'],
                'experience_level': resume['experience_level'],
                'location': resume['parsed_sections']['contact_info']['location'],
            }
            
            # ATS Analysis features
            ats_analysis = resume['ats_analysis']
            feature_dict.update({
                'overall_ats_score': ats_analysis['overall_score'],
                'contact_score': ats_analysis['section_scores']['contact_info'],
                'summary_score': ats_analysis['section_scores']['summary'],
                'experience_score': ats_analysis['section_scores']['experience'],
                'education_score': ats_analysis['section_scores']['education'],
                'skills_score': ats_analysis['section_scores']['skills'],
                'keyword_density': ats_analysis['keyword_density'],
                'quantified_achievements': ats_analysis['quantified_achievements'],
                'action_verbs_count': ats_analysis['action_verbs_count'],
                'formatting_score': ats_analysis['formatting_score'],
                'readability_score': ats_analysis['readability_score'],
            })
            
            # Success metrics
            success_metrics = resume['job_application_success']
            feature_dict.update({
                'total_applications': success_metrics['total_applications'],
                'responses_received': success_metrics['responses_received'],
                'interviews_conducted': success_metrics['interviews_conducted'],
                'offers_received': success_metrics['offers_received'],
                'response_rate': success_metrics['response_rate'],
                'interview_rate': success_metrics['interview_rate'],
                'offer_rate': success_metrics['offer_rate'],
                'average_salary_offered': success_metrics['average_salary_offered'],
            })
            
            # Engineered features
            parsed_sections = resume['parsed_sections']
            
            # Skills analysis
            skills = parsed_sections['skills']
            feature_dict.update({
                'skills_count': len(skills),
                'technical_skills_count': len([s for s in skills if any(tech in s.lower() 
                    for tech in ['python', 'java', 'javascript', 'sql', 'aws', 'docker', 'kubernetes'])]),
                'soft_skills_count': len([s for s in skills if any(soft in s.lower() 
                    for soft in ['leadership', 'communication', 'teamwork', 'management'])]),
            })
            
            # Text analysis
            full_text = resume['full_text']
            feature_dict.update({
                'text_length': len(full_text),
                'word_count': len(full_text.split()),
                'sentence_count': len(full_text.split('.')),
                'avg_sentence_length': len(full_text.split()) / max(len(full_text.split('.')), 1),
                'summary_length': len(parsed_sections['summary']),
                'summary_word_count': len(parsed_sections['summary'].split()),
            })
            
            # Experience analysis
            experience = parsed_sections['experience']
            if experience:
                feature_dict.update({
                    'experience_entries': len(experience),
                    'avg_achievements_per_job': feature_dict['quantified_achievements'] / max(len(experience), 1),
                })
            else:
                feature_dict.update({
                    'experience_entries': 0,
                    'avg_achievements_per_job': 0,
                })
            
            # Education analysis
            education = parsed_sections['education']
            feature_dict.update({
                'education_entries': len(education),
                'has_advanced_degree': 1 if any('master' in ed.get('degree', '').lower() or 
                                               'phd' in ed.get('degree', '').lower() or
                                               'doctorate' in ed.get('degree', '').lower()
                                               for ed in education) else 0,
                'has_gpa': 1 if any('gpa' in ed for ed in education) else 0,
            })
            
            # Location analysis
            location = parsed_sections['contact_info']['location']
            major_cities = ['san francisco', 'new york', 'seattle', 'boston', 'austin', 'chicago', 'los angeles']
            feature_dict['major_city'] = 1 if any(city in location.lower() for city in major_cities) else 0
            
            # Contact completeness
            contact_info = parsed_sections['contact_info']
            contact_completeness = sum([
                1 if contact_info.get('email') else 0,
                1 if contact_info.get('phone') else 0,
                1 if contact_info.get('linkedin') else 0,
                1 if contact_info.get('github') else 0,
            ])
            feature_dict['contact_completeness'] = contact_completeness
            
            features.append(feature_dict)
        
        return pd.DataFrame(features)
    
    def extract_job_features(self, job_data):
        """Extract and engineer features from job posting data"""
        print("Extracting job features...")
        
        features = []
        
        for job in job_data['job_postings']:
            feature_dict = {
                'id': job['id'],
                'title': job['title'],
                'company': job['company'],
                'location': job['location'],
                'industry': job['industry'],
                'company_size': job['company_size'],
                'ats_system': job['ats_system'],
                'job_type': job['job_type'],
                'remote_option': job['remote_option'],
            }
            
            # Salary analysis
            salary_range = job['salary_range']
            feature_dict.update({
                'salary_min': salary_range['min'],
                'salary_max': salary_range['max'],
                'salary_avg': (salary_range['min'] + salary_range['max']) / 2,
                'salary_range_width': salary_range['max'] - salary_range['min'],
            })
            
            # Hiring metrics
            hiring_metrics = job['hiring_metrics']
            feature_dict.update({
                'applications_received': hiring_metrics['applications_received'],
                'initial_screenings': hiring_metrics['initial_screenings'],
                'offers_extended': hiring_metrics['offers_extended'],
                'offers_accepted': hiring_metrics['offers_accepted'],
                'time_to_hire_days': hiring_metrics['time_to_hire_days'],
                'application_to_screening_rate': hiring_metrics['conversion_rates']['application_to_screening'],
                'offer_acceptance_rate': hiring_metrics['conversion_rates']['offer_to_acceptance'],
            })
            
            # ATS requirements
            ats_requirements = job['ats_requirements']
            feature_dict.update({
                'keyword_strictness': ats_requirements['keyword_matching_strictness'],
                'min_keyword_matches': ats_requirements['minimum_keyword_matches'],
                'experience_weight': ats_requirements['scoring_weights']['experience_match'],
                'skills_weight': ats_requirements['scoring_weights']['skills_match'],
                'education_weight': ats_requirements['scoring_weights']['education_match'],
                'keyword_density_weight': ats_requirements['scoring_weights']['keyword_density'],
            })
            
            # Skills analysis
            required_skills = job['required_skills']
            nice_to_have_skills = job['nice_to_have_skills']
            
            feature_dict.update({
                'required_skills_count': len(required_skills),
                'nice_to_have_skills_count': len(nice_to_have_skills),
                'total_skills_count': len(required_skills) + len(nice_to_have_skills),
                'skills_flexibility': len(nice_to_have_skills) / max(len(required_skills), 1),
            })
            
            # Job description analysis
            job_description = job['job_description']
            feature_dict.update({
                'description_length': len(job_description),
                'description_word_count': len(job_description.split()),
                'description_sentence_count': len(job_description.split('.')),
            })
            
            # Requirements analysis
            required_qualifications = job['required_qualifications']
            preferred_qualifications = job['preferred_qualifications']
            
            feature_dict.update({
                'required_qualifications_count': len(required_qualifications),
                'preferred_qualifications_count': len(preferred_qualifications),
                'total_qualifications_count': len(required_qualifications) + len(preferred_qualifications),
                'qualification_flexibility': len(preferred_qualifications) / max(len(required_qualifications), 1),
            })
            
            # Benefits analysis
            benefits = job['benefits']
            feature_dict['benefits_count'] = len(benefits)
            
            # Location analysis
            major_cities = ['san francisco', 'new york', 'seattle', 'boston', 'austin', 'chicago', 'los angeles']
            feature_dict['major_city'] = 1 if any(city in job['location'].lower() for city in major_cities) else 0
            
            features.append(feature_dict)
        
        return pd.DataFrame(features)
    
    def encode_categorical_features(self, df, categorical_columns, fit=True):
        """Encode categorical features using label encoding"""
        print(f"Encoding categorical features: {categorical_columns}")
        
        df_encoded = df.copy()
        
        for column in categorical_columns:
            if column in df_encoded.columns:
                if fit:
                    encoder = LabelEncoder()
                    df_encoded[f'{column}_encoded'] = encoder.fit_transform(df_encoded[column].astype(str))
                    self.encoders[column] = encoder
                else:
                    if column in self.encoders:
                        # Handle unseen categories
                        encoder = self.encoders[column]
                        unique_values = set(encoder.classes_)
                        df_encoded[column] = df_encoded[column].apply(
                            lambda x: x if x in unique_values else 'unknown'
                        )
                        # Add 'unknown' to encoder if not present
                        if 'unknown' not in unique_values:
                            encoder.classes_ = np.append(encoder.classes_, 'unknown')
                        df_encoded[f'{column}_encoded'] = encoder.transform(df_encoded[column].astype(str))
        
        return df_encoded
    
    def scale_numerical_features(self, df, numerical_columns, scaler_type='standard', fit=True):
        """Scale numerical features"""
        print(f"Scaling numerical features using {scaler_type} scaler")
        
        df_scaled = df.copy()
        
        if scaler_type == 'standard':
            scaler = StandardScaler()
        elif scaler_type == 'minmax':
            scaler = MinMaxScaler()
        else:
            raise ValueError("scaler_type must be 'standard' or 'minmax'")
        
        if fit:
            df_scaled[numerical_columns] = scaler.fit_transform(df_scaled[numerical_columns])
            self.scalers[scaler_type] = scaler
        else:
            if scaler_type in self.scalers:
                df_scaled[numerical_columns] = self.scalers[scaler_type].transform(df_scaled[numerical_columns])
        
        return df_scaled
    
    def create_text_features(self, df, text_column, max_features=1000, fit=True):
        """Create TF-IDF features from text data"""
        print(f"Creating text features from {text_column}")
        
        if fit:
            vectorizer = TfidfVectorizer(
                max_features=max_features,
                stop_words='english',
                ngram_range=(1, 2),
                min_df=2,
                max_df=0.8
            )
            
            # Clean text data
            clean_texts = [self.clean_text(text) for text in df[text_column]]
            
            # Fit and transform
            tfidf_matrix = vectorizer.fit_transform(clean_texts)
            self.vectorizers[text_column] = vectorizer
        else:
            if text_column in self.vectorizers:
                vectorizer = self.vectorizers[text_column]
                clean_texts = [self.clean_text(text) for text in df[text_column]]
                tfidf_matrix = vectorizer.transform(clean_texts)
            else:
                raise ValueError(f"Vectorizer for {text_column} not found. Fit first.")
        
        # Create feature names
        feature_names = [f'{text_column}_tfidf_{i}' for i in range(tfidf_matrix.shape[1])]
        
        # Convert to DataFrame
        tfidf_df = pd.DataFrame(tfidf_matrix.toarray(), columns=feature_names, index=df.index)
        
        return pd.concat([df, tfidf_df], axis=1)
    
    def handle_missing_values(self, df, strategy='median'):
        """Handle missing values in the dataset"""
        print(f"Handling missing values using {strategy} strategy")
        
        df_filled = df.copy()
        
        for column in df_filled.columns:
            if df_filled[column].dtype in ['int64', 'float64']:
                if strategy == 'median':
                    df_filled[column].fillna(df_filled[column].median(), inplace=True)
                elif strategy == 'mean':
                    df_filled[column].fillna(df_filled[column].mean(), inplace=True)
                elif strategy == 'zero':
                    df_filled[column].fillna(0, inplace=True)
            else:
                df_filled[column].fillna('unknown', inplace=True)
        
        return df_filled
    
    def create_interaction_features(self, df):
        """Create interaction features between important variables"""
        print("Creating interaction features...")
        
        df_interactions = df.copy()
        
        # ATS score interactions
        if 'overall_ats_score' in df_interactions.columns and 'skills_count' in df_interactions.columns:
            df_interactions['ats_skills_interaction'] = df_interactions['overall_ats_score'] * df_interactions['skills_count']
        
        if 'quantified_achievements' in df_interactions.columns and 'experience_entries' in df_interactions.columns:
            df_interactions['achievements_experience_ratio'] = (
                df_interactions['quantified_achievements'] / 
                df_interactions['experience_entries'].replace(0, 1)
            )
        
        if 'keyword_density' in df_interactions.columns and 'word_count' in df_interactions.columns:
            df_interactions['keyword_word_ratio'] = (
                df_interactions['keyword_density'] * df_interactions['word_count']
            )
        
        # Success rate interactions
        if 'response_rate' in df_interactions.columns and 'interview_rate' in df_interactions.columns:
            df_interactions['response_interview_product'] = (
                df_interactions['response_rate'] * df_interactions['interview_rate']
            )
        
        return df_interactions
    
    def preprocess_resume_data(self, resume_data, fit=True):
        """Complete preprocessing pipeline for resume data"""
        print("\n🔄 PREPROCESSING RESUME DATA")
        print("-" * 40)
        
        # Extract features
        df = self.extract_resume_features(resume_data)
        
        # Handle missing values
        df = self.handle_missing_values(df)
        
        # Create interaction features
        df = self.create_interaction_features(df)
        
        # Define feature types
        categorical_columns = ['industry', 'experience_level', 'location']
        numerical_columns = [
            'overall_ats_score', 'keyword_density', 'quantified_achievements',
            'action_verbs_count', 'skills_count', 'formatting_score', 'readability_score',
            'text_length', 'word_count', 'sentence_count', 'avg_sentence_length'
        ]
        
        # Encode categorical features
        df = self.encode_categorical_features(df, categorical_columns, fit=fit)
        
        # Scale numerical features
        df = self.scale_numerical_features(df, numerical_columns, fit=fit)
        
        print(f"✅ Resume data preprocessed: {df.shape}")
        return df
    
    def preprocess_job_data(self, job_data, fit=True):
        """Complete preprocessing pipeline for job data"""
        print("\n🔄 PREPROCESSING JOB DATA")
        print("-" * 40)
        
        # Extract features
        df = self.extract_job_features(job_data)
        
        # Handle missing values
        df = self.handle_missing_values(df)
        
        # Define feature types
        categorical_columns = ['industry', 'company_size', 'ats_system', 'job_type', 'remote_option', 'keyword_strictness']
        numerical_columns = [
            'salary_avg', 'applications_received', 'time_to_hire_days',
            'required_skills_count', 'total_skills_count', 'min_keyword_matches'
        ]
        
        # Encode categorical features
        df = self.encode_categorical_features(df, categorical_columns, fit=fit)
        
        # Scale numerical features
        df = self.scale_numerical_features(df, numerical_columns, fit=fit)
        
        print(f"✅ Job data preprocessed: {df.shape}")
        return df
    
    def save_preprocessor(self, filepath):
        """Save the preprocessor state"""
        import pickle
        
        preprocessor_state = {
            'scalers': self.scalers,
            'encoders': self.encoders,
            'vectorizers': self.vectorizers
        }
        
        with open(filepath, 'wb') as f:
            pickle.dump(preprocessor_state, f)
        
        print(f"✅ Preprocessor saved to {filepath}")
    
    def load_preprocessor(self, filepath):
        """Load the preprocessor state"""
        import pickle
        
        with open(filepath, 'rb') as f:
            preprocessor_state = pickle.load(f)
        
        self.scalers = preprocessor_state['scalers']
        self.encoders = preprocessor_state['encoders']
        self.vectorizers = preprocessor_state['vectorizers']
        
        print(f"✅ Preprocessor loaded from {filepath}")

def main():
    """Main preprocessing function"""
    print("🔧 ATS DATA PREPROCESSING PIPELINE")
    print("=" * 50)
    
    # Initialize preprocessor
    preprocessor = ATSDataPreprocessor()
    
    try:
        # Load raw data
        resume_data, job_data = preprocessor.load_raw_data(
            'datasets/resume_training_dataset.json',
            'datasets/job_descriptions_dataset.json'
        )
        
        # Preprocess resume data
        resume_df = preprocessor.preprocess_resume_data(resume_data, fit=True)
        
        # Preprocess job data
        job_df = preprocessor.preprocess_job_data(job_data, fit=True)
        
        # Save preprocessed data
        resume_df.to_csv('preprocessed_resume_data.csv', index=False)
        job_df.to_csv('preprocessed_job_data.csv', index=False)
        
        # Save preprocessor
        preprocessor.save_preprocessor('ats_preprocessor.pkl')
        
        print("\n🎉 PREPROCESSING COMPLETE!")
        print("=" * 50)
        print("Files created:")
        print("  - preprocessed_resume_data.csv")
        print("  - preprocessed_job_data.csv")
        print("  - ats_preprocessor.pkl")
        
        return resume_df, job_df, preprocessor
        
    except Exception as e:
        print(f"❌ Error during preprocessing: {str(e)}")
        return None, None, None

if __name__ == "__main__":
    resume_df, job_df, preprocessor = main()
