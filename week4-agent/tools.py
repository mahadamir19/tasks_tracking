import os
import requests
from dotenv import load_dotenv
from langchain_core.tools import tool
from pypdf import PdfReader

load_dotenv()

@tool
def web_search(query: str) -> str:
    """Searches the web for current information. Use this when you need up-to-date facts."""
    print(f"\n[Executing Tool] web_search with query: '{query}'")
    
    api_key = os.getenv("SERPAPI_API_KEY")
    if not api_key:
        return "Error: Search API key not found."
    
    url = "https://serpapi.com/search"
    params = {
        "engine": "google",
        "q": query,
        "api_key": api_key
    }
    
    try:
        response = requests.get(url, params=params)
        response.raise_for_status()
        results = response.json()
        
        if "organic_results" in results:
            snippets = [f"- {res.get('title')}: {res.get('snippet')}" for res in results["organic_results"][:3]]
            return "\n".join(snippets)
        else:
            return "No relevant search results found."
            
    except Exception as e:
        return f"Search tool encountered an error: {str(e)}"

@tool
def read_local_file(filepath: str) -> str:
    """Reads the contents of a local .txt or .pdf file. Provide the exact file path."""
    print(f"\n[Executing Tool] read_local_file with filepath: '{filepath}'")
    
    if not os.path.exists(filepath):
        return f"Error: The file at {filepath} was not found."
    
    try:
        if filepath.lower().endswith('.txt'):
            with open(filepath, 'r', encoding='utf-8') as file:
                return file.read()
                
        elif filepath.lower().endswith('.pdf'):
            reader = PdfReader(filepath)
            text = ""
            for page in reader.pages:
                extracted = page.extract_text()
                if extracted:
                    text += extracted + "\n"
            return text if text else "Error: Could not extract text from this PDF."
            
        else:
            return "Error: Unsupported file format. Only .txt and .pdf are allowed."
            
    except Exception as e:
        return f"File-read plugin encountered an error: {str(e)}"