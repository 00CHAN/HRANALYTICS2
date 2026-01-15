# ISRP Academic Promotion System

This repository contains the ISRP Academic Promotion System, originally a prototype in HTML/JS, now integrated with a Python/Streamlit backend for AI capabilities.

## Architecture

The system supports 4 key roles:
1.  **Administrator**: System governance, User management.
2.  **HR Staff**: Data ingestion, Validation, Anomaly detection.
3.  **Faculty**: Profile management, Document upload, Self-evaluation.
4.  **CAPP Panel**: Final review and recommendation.

## Backend Features
-   **Vector Database**: ChromaDB for document indexing and retrieval (RAG).
-   **AI Engine**: Llama 3 (via Ollama) for decision support and explanation.
-   **OCR**: EasyOCR for scanning and processing 201 files.
-   **Frontend**: Streamlit for a reactive, data-driven UI.

## Setup & Run Instructions

### Prerequisites
1.  **Python 3.10+**
2.  **Ollama**: Download and install from [ollama.com](https://ollama.com).
    *   Run `ollama run llama3` in your terminal to pull the model.

### Installation
1.  Clone this repository.
2.  Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```

### Running the App
Run the Streamlit application:
```bash
streamlit run app.py
```

### Mock Mode (For Testing without Ollama)
If Ollama is not running, the system will fallback to a Mock LLM for demonstration purposes.
