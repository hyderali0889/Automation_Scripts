import os
import requests
import json

for i in range (20) :

    # Define the URL with query parameters
    url = "https://archivist5.manticapps.com/AccInvoiceFinalized/GetFinalizedInvoices"
    params = {
        "classId": # Replace with the actual class ID for each iteration,
        "sectionId": # Replace with the actual section ID for each iteration,
        "studentId": "null",
        "feeTermId": # Replace with the actual fee term ID for each iteration,
        "feeSlipId": "null",
        "FromDate": "null",
        "ToDate": "null",
        "FromInvNbr": "null",
        "ToInvNbr": "null",
        "type": 1,
        "_": 1741495831448
    }

    # Define the headers
    headers = {
       # Add any necessary headers here, such as authentication tokens or user-agent
    }

    try:
        # Make the GET request
        response = requests.get(url, params=params, headers=headers)
        
        # Raise an exception for bad status codes
        response.raise_for_status()
        
        # Print the response content
        dat = json.loads(response.text)
        for l in range(len(dat)):
         print(len(dat) , dat[l]["InternalStudentId"] , dat[l]["StudentName"] , dat[l]["UploadURL"])
         try: 
                headers1 = {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'}
                save_directory = dat[l]["Grade"]
                if not os.path.exists(save_directory):
                 os.makedirs(save_directory)
                # Create sequential filename
                filename = f"{str(l + 1)+ "-" + str(dat[l]["InternalStudentId"]) + "-" + str(dat[l]["StudentName"]) + "-"+ str(len(dat))}.pdf"
                save_path = os.path.join(save_directory, filename)  
                # Send GET request to download the file
                print(f"Downloading: {dat[l]["UploadURL"]}")
                response = requests.get(dat[l]["UploadURL"], headers=headers1, stream=True)
                response.raise_for_status()  # Raise an exception for bad status codes
                
                # Write the content to file
                with open(save_path, 'wb') as f:
                    for chunk in response.iter_content(chunk_size=8192):
                        if chunk:
                            f.write(chunk)                
                print(f"Saved as: {save_path}")
                
         except requests.exceptions.RequestException as e:
                print(f"Error downloading {dat[l]["InternalStudentId"]}: {str(e)}")
         except Exception as e:
                print(f"Unexpected error with {dat[l]["InternalStudentId"]}: {str(e)}")       
    except requests.exceptions.RequestException as e:
        print(f"An error occurred: {e}")