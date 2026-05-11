
import requests
import os

def download_pdfs(url_list, save_directory="T",):
    """
    Download multiple PDF files from a list of URLs and name them sequentially
    
    Parameters:
    url_list (list): List of URLs pointing to PDF files
    save_directory (str): Directory where PDFs will be saved
    """
    
    # Create directory if it doesn't exist
    if not os.path.exists(save_directory):
        os.makedirs(save_directory)
    
    # Headers to mimic a browser request
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    }

    names=[
# Add names here







       ]

    for i, url in enumerate(url_list, 0):  # Start counting from 1
        try: 
            # Create sequential filename
            filename = f"{names[i]}.pdf"
            save_path = os.path.join(save_directory, filename)
            
            # Send GET request to download the file
            print(f"Downloading: {url}")
            response = requests.get(url, headers=headers, stream=True)
            response.raise_for_status()  # Raise an exception for bad status codes
            
            # Write the content to file
            with open(save_path, 'wb') as f:
                for chunk in response.iter_content(chunk_size=8192):
                    if chunk:
                        f.write(chunk)
            
            print(f"Saved as: {save_path}")
            
        except requests.exceptions.RequestException as e:
            print(f"Error downloading {url}: {str(e)}")
        except Exception as e:
            print(f"Unexpected error with {url}: {str(e)}")

# Example usage
if __name__ == "__main__":
    # List of PDF URLs to download
       pdf_urls = [
# Add PDF URLs here

 ]
      
    
    # Download the PDFs
download_pdfs(pdf_urls)