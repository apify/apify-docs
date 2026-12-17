import httpx2
from bs4 import BeautifulSoup

url = "https://www.theguardian.com/sport/formulaone"
response = httpx2.get(url)
response.raise_for_status()

soup = BeautifulSoup(response.text, "html.parser")

for heading in soup.select("#maincontent ul li h3"):
    if title := heading.text.strip():
        print(title)
