import os
import json
import requests
from dotenv import load_dotenv

load_dotenv()

# Configuration
API_KEY = os.getenv('GOOGLE_API_KEY')
CSE_ID = os.getenv('GOOGLE_CSE_ID')
SCHOOLS_FILE = 'src/data/schools.json'
OUTPUT_FILE = 'src/data/schools_with_images.json'

def get_image_url(query):
    """Fetch the first image URL from Google Custom Search API."""
    if not API_KEY or not CSE_ID:
        print("Error: GOOGLE_API_KEY or GOOGLE_CSE_ID not found in environment.")
        return None
        
    url = "https://www.googleapis.com/customsearch/v1"
    params = {
        'q': query + " facade bâtiment école",
        'cx': CSE_ID,
        'key': API_KEY,
        'searchType': 'image',
        'num': 1,
        'imgSize': 'large'
    }
    
    try:
        response = requests.get(url, params=params)
        response.raise_for_status()
        results = response.json().get('items')
        if results:
            return results[0]['link']
    except Exception as e:
        print(f"Error searching for {query}: {e}")
    return None

def main():
    if not os.path.exists(SCHOOLS_FILE):
        print(f"Error: {SCHOOLS_FILE} not found.")
        return

    with open(SCHOOLS_FILE, 'r', encoding='utf-8') as f:
        schools = json.load(f)

    updated_schools = []
    for school in schools:
        print(f"Searching for: {school['name']}...")
        real_image = get_image_url(school['name'])
        if real_image:
            school['image'] = real_image
            print(f"Found: {real_image}")
        else:
            print(f"No image found for {school['name']}, keeping placeholder.")
        updated_schools.append(school)

    with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
        json.dump(updated_schools, f, indent=2, ensure_ascii=False)
    
    print(f"\nDone! Updated data saved to {OUTPUT_FILE}")

if __name__ == "__main__":
    main()
