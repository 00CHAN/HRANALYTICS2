import os
import json
import datetime
import pandas as pd
from typing import List, Dict, Optional, Any

# Attempt to import specialized libraries
try:
    import chromadb
    from chromadb.utils import embedding_functions
    CHROMA_AVAILABLE = True
except ImportError:
    CHROMA_AVAILABLE = False
    print("ChromaDB not found. Vector features will be mocked.")

try:
    import easyocr
    OCR_AVAILABLE = True
except ImportError:
    OCR_AVAILABLE = False
    print("EasyOCR not found. OCR features will be mocked.")

try:
    import ollama
    OLLAMA_AVAILABLE = True
except ImportError:
    OLLAMA_AVAILABLE = False
    print("Ollama not found. LLM features will be mocked.")

# --- Data Models & Dummy Data ---

class DataStore:
    def __init__(self):
        # Ported from data.js
        self.users = [
            {'id': 1, 'username': 'admin', 'password': 'admin123', 'role': 'admin', 'name': 'John Admin', 'email': 'admin@university.edu', 'department': 'IT'},
            {'id': 2, 'username': 'hr', 'password': 'hr123', 'role': 'hr', 'name': 'Maria HR', 'email': 'hr@university.edu', 'department': 'HR'},
            {'id': 3, 'username': 'faculty', 'password': 'faculty123', 'role': 'faculty', 'name': 'Dr. Robert Smith', 'email': 'r.smith@university.edu', 'department': 'CS'},
            {'id': 4, 'username': 'capp', 'password': 'capp123', 'role': 'capp', 'name': 'Prof. Jane Doe', 'email': 'j.doe@university.edu', 'department': 'Academic Affairs'}
        ]

        self.employees = [
            {
                'id': 1, 'employeeId': 'EMP001', 'surname': 'Smith', 'firstName': 'Robert', 'middleInitial': 'A',
                'birthdate': '1980-05-15', 'sex': 'Male', 'civilStatus': 'Married', 'position': 'Assistant Professor II',
                'department': 'Computer Science', 'employmentStatus': 'Permanent', 'dateHired': '2015-06-01',
                'yearsInService': 9, 'teachingLoad': 18, 'terRating': 'Very Satisfactory', 'currentRank': 'Assistant Professor II'
            },
            {
                'id': 2, 'employeeId': 'EMP002', 'surname': 'Garcia', 'firstName': 'Maria', 'middleInitial': 'B',
                'birthdate': '1975-03-20', 'sex': 'Female', 'civilStatus': 'Married', 'position': 'Associate Professor I',
                'department': 'Mathematics', 'employmentStatus': 'Permanent', 'dateHired': '2010-08-15',
                'yearsInService': 14, 'teachingLoad': 15, 'terRating': 'Outstanding', 'currentRank': 'Associate Professor I'
            },
            {
                'id': 3, 'employeeId': 'EMP003', 'surname': 'Reyes', 'firstName': 'Juan', 'middleInitial': 'C',
                'birthdate': '1985-11-10', 'sex': 'Male', 'civilStatus': 'Single', 'position': 'Instructor III',
                'department': 'Engineering', 'employmentStatus': 'Permanent', 'dateHired': '2018-01-10',
                'yearsInService': 6, 'teachingLoad': 20, 'terRating': 'Satisfactory', 'currentRank': 'Instructor III'
            }
        ]

        self.applications = [
             {
                'id': 1, 'employeeId': 'EMP001', 'employeeName': 'Robert A. Smith', 'currentRank': 'Assistant Professor II',
                'targetRank': 'Associate Professor I', 'status': 'Under HR Review', 'submittedDate': '2024-01-15',
                'isrpScore': 85.5, 'eligibility': 'Eligible', 'documents': ['Diploma', 'TER', 'Research Papers'],
                'categoryScores': {'teaching': 25, 'research': 30, 'extension': 15, 'production': 15.5}
            },
            {
                'id': 2, 'employeeId': 'EMP002', 'employeeName': 'Maria B. Garcia', 'currentRank': 'Associate Professor I',
                'targetRank': 'Associate Professor II', 'status': 'Pending', 'submittedDate': '2024-01-20',
                'isrpScore': 92.0, 'eligibility': 'Eligible', 'documents': ['Diploma', 'TER', 'Research Papers', 'Certificates'],
                'categoryScores': {'teaching': 28, 'research': 35, 'extension': 18, 'production': 11}
            }
        ]

        self.system_settings = {
            'isrpWeights': {'teaching': 0.30, 'research': 0.35, 'extension': 0.20, 'production': 0.15},
            'thresholds': {'minScore': 75, 'maxScore': 100}
        }

        self.anomalies = [
            {'id': 1, 'employeeId': 'EMP003', 'type': 'Unusual Scoring Pattern', 'description': 'Research score increased by 15 points in one cycle', 'severity': 'High', 'detectedDate': '2024-01-24'},
            {'id': 2, 'employeeId': 'EMP005', 'type': 'Potential Duplicate', 'description': 'Similar document uploaded twice', 'severity': 'Medium', 'detectedDate': '2024-01-23'}
        ]

        self.cappCandidates = [
            {'id': 1, 'employeeId': 'EMP001', 'name': 'Robert A. Smith', 'currentRank': 'Assistant Professor II', 'targetRank': 'Associate Professor I', 'isrpScore': 85.5, 'status': 'Pending Review', 'reviewDate': None},
            {'id': 2, 'employeeId': 'EMP002', 'name': 'Maria B. Garcia', 'currentRank': 'Associate Professor I', 'targetRank': 'Associate Professor II', 'isrpScore': 92.0, 'status': 'Under Deliberation', 'reviewDate': '2024-01-23'}
        ]

# --- Managers ---

class UserManager:
    def __init__(self, data_store: DataStore):
        self.data_store = data_store

    def authenticate(self, username, password, role):
        for user in self.data_store.users:
            if user['username'] == username and user['password'] == password and user['role'] == role:
                return user
        return None

class VectorDBManager:
    def __init__(self):
        self.client = None
        self.collection = None
        if CHROMA_AVAILABLE:
            try:
                self.client = chromadb.Client() # In-memory for simplicity/demo
                self.collection = self.client.get_or_create_collection("isrp_documents")
            except Exception as e:
                print(f"Error initializing ChromaDB: {e}")

    def add_document(self, doc_id: str, text: str, metadata: Dict):
        if self.collection:
            self.collection.add(
                documents=[text],
                metadatas=[metadata],
                ids=[doc_id]
            )
            return True
        return False

    def query(self, query_text: str, n_results: int = 3):
        if self.collection:
            return self.collection.query(
                query_texts=[query_text],
                n_results=n_results
            )
        return {"documents": [["Mock document content related to " + query_text]], "metadatas": [[{"source": "Mock Source"}]]}

class OCRProcessor:
    def __init__(self):
        self.reader = None
        if OCR_AVAILABLE:
            try:
                # English language
                self.reader = easyocr.Reader(['en'], gpu=False)
            except Exception as e:
                print(f"Error initializing EasyOCR: {e}")

    def extract_text(self, image_path_or_bytes):
        if self.reader:
            try:
                result = self.reader.readtext(image_path_or_bytes)
                text = " ".join([res[1] for res in result])
                return text
            except Exception as e:
                return f"Error processing image: {e}"
        return "OCR Library not available. This is a mock extraction."

class LLMService:
    def __init__(self):
        self.model = "llama3"

    def generate_response(self, prompt: str, context: str = "") -> str:
        full_prompt = f"Context: {context}\n\nUser Question: {prompt}\n\nAnswer (as ISRP Assistant):"

        if OLLAMA_AVAILABLE:
            try:
                response = ollama.chat(model=self.model, messages=[
                    {'role': 'user', 'content': full_prompt},
                ])
                return response['message']['content']
            except Exception as e:
                return f"Error communicating with Ollama: {e}. Ensure 'ollama run llama3' is executed."

        # Fallback Mock Responses
        if "why" in prompt.lower() and "ineligible" in prompt.lower():
            return "**XAI Explanation:** The candidate lacks the required years of service (Min: 7 years). \n\n**Source:** ISRP 2005 Table of Weights."
        elif "missing" in prompt.lower():
            return "**Missing Documents:**\n1. Research Papers (2)\n2. Training Certificate\n\n**Source:** Document Validation Checklist."
        else:
            return f"I am a mock AI assistant. I received your query: '{prompt}'. To enable real AI, please install and run Ollama with Llama 3."

class EvaluationEngine:
    def __init__(self, data_store: DataStore):
        self.data_store = data_store

    def calculate_score(self, category_scores):
        weights = self.data_store.system_settings['isrpWeights']
        total = (
            category_scores.get('teaching', 0) * weights['teaching'] +
            category_scores.get('research', 0) * weights['research'] +
            category_scores.get('extension', 0) * weights['extension'] +
            category_scores.get('production', 0) * weights['production']
        )
        return round(total, 2)

    def what_if_analysis(self, application_id, changes: Dict):
        # find application
        app = next((a for a in self.data_store.applications if a['id'] == application_id), None)
        if not app:
            return None

        current_scores = app['categoryScores']
        new_scores = current_scores.copy()

        explanation = []

        if 'terRating' in changes:
            # Mock logic: improvement in TER increases teaching score
            gain = 0
            if changes['terRating'] == 'Outstanding': gain = 5
            elif changes['terRating'] == 'Very Satisfactory': gain = 3
            new_scores['teaching'] += gain
            explanation.append(f"TER Rating improvement adds +{gain} to Teaching.")

        if 'researchPapers' in changes:
            gain = changes['researchPapers'] * 5
            new_scores['research'] += gain
            explanation.append(f"Adding {changes['researchPapers']} papers adds +{gain} to Research.")

        original_total = app['isrpScore']
        new_total = self.calculate_score(new_scores)

        # Cap at max score
        max_score = self.data_store.system_settings['thresholds']['maxScore']
        new_total = min(new_total, max_score)

        return {
            'original_score': original_total,
            'new_score': new_total,
            'difference': round(new_total - original_total, 2),
            'explanation': explanation,
            'eligible': new_total >= self.data_store.system_settings['thresholds']['minScore']
        }

# Singleton Instances
data_store = DataStore()
user_manager = UserManager(data_store)
vector_db = VectorDBManager()
ocr_processor = OCRProcessor()
llm_service = LLMService()
evaluation_engine = EvaluationEngine(data_store)
