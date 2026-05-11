import requests
import json
import os

def fetch_api_data(api_urls, output_directory="api_responses"):
    """
    Send GET requests to multiple APIs and save responses as JSON files
    
    Parameters:
    api_urls (list): List of API endpoint URLs
    output_directory (str): Directory where JSON responses will be saved
    """
    
    # Create directory if it doesn't exist
    if not os.path.exists(output_directory):
        os.makedirs(output_directory)
    
    # Headers to mimic a browser request
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    }
    
    # Dictionary to store all responses
    all_responses = {}
    
    for i, url in enumerate(api_urls, 1):
        try:
            print(f"Fetching data from: {url}")
            # Send GET request
            response = requests.get(url, headers=headers, timeout=10)
            response.raise_for_status()  # Raise an exception for bad status codes
            
            # Convert response to JSON
            try:
                json_data = response.json()
            except json.JSONDecodeError:
                # If response isn't JSON, store as text
                json_data = {"raw_text": response.text}
            
            # Store in dictionary
            all_responses[f"api_{i}"] = json_data

            print(json_data)
            
           
            
        except requests.exceptions.RequestException as e:
            print(f"Error fetching {url}: {str(e)}")
            all_responses[f"api_{i}"] = {"error": str(e)}
        except Exception as e:
            print(f"Unexpected error with {url}: {str(e)}")
            all_responses[f"api_{i}"] = {"error": str(e)}
    
    # Save all responses in a single file
    all_responses_path = os.path.join(output_directory, "all_responses.json")
    with open(all_responses_path, 'w', encoding='utf-8') as f:
        json.dump(all_responses, f, indent=4, ensure_ascii=False)
    
    print(f"Saved all responses to: {all_responses_path}")
    
    return all_responses

# Example usage
if __name__ == "__main__":
    # List of API URLs to fetch
    api_urls = [
# Add API URLs here
    
    ]
    
    # Fetch data and get responses
    responses = fetch_api_data(api_urls)