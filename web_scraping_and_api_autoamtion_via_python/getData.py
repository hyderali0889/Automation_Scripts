import requests

# Define the URL with query parameters
url =   # Replace with the actual API endpoint URL

# Define the query parameters
params = {
    'studentId': '', # Replace with the actual student ID
    'type': "'availing'",
    '_dc': '1725945192338'
}

# Define the headers
headers = {
    # Add any necessary headers here, such as authentication tokens or user-agent
}

# Perform the GET request
response = requests.get(url, headers=headers, params=params)


# Check if the request was successful
if response.status_code == 200:
    # Print the response data
    print(response.json())
else:
    # Print an error message
    print(f"Error: {response.status_code} - {response.text}")
