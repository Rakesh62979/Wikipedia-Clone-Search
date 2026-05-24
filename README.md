Wikipedia Search App

A responsive and dynamic web application that allows users to search Wikipedia articles instantly using the Wikipedia Search API. The application fetches and displays search results in real-time, providing article titles, descriptions, and direct links to Wikipedia pages.

📸 Project Preview

Enter a keyword in the search bar and press Enter to fetch related Wikipedia articles instantly. Results are displayed dynamically with clickable links and short descriptions for a seamless browsing experience.

Features

🔎 Real-time Wikipedia article search
⚡ Fast API integration using the Fetch API
🔄 Loading spinner while fetching data
📄 Displays article title, link, and description
🔗 Clickable URLs that open in a new tab
📱 Fully responsive design using Bootstrap 4
🧩 Dynamic DOM manipulation using JavaScript


🛠️ Technologies Used

Technology		Purpose
HTML5			Structure of the web page
CSS3			Styling and layout
JavaScript (ES6)	Application logic and DOM handling
Bootstrap 4		Responsive UI design
Fetch API		API requests and data fetching
Wikipedia Search API	Fetching Wikipedia articles

📁 Project Structure

wikipedia-search-app/
│
├── index.html       # Main HTML structure
├── script.js        # JavaScript functionality
└── README.md        # Project documentation


⚙️ Working Process

The user enters a keyword in the search input field.
When the Enter key is pressed, a GET request is sent to the Wikipedia Search API.
A loading spinner appears while data is being fetched.
Search results are dynamically created and displayed on the page.

Each result includes:
Article Title
Wikipedia URL
Short Description

🔗 API Endpoint

GET https://apis.ccbp.in/wiki-search?search={keyword}
Sample API Response
{
  "search_results": [
    {
      "title": "Article Title",
      "link": "https://en.wikipedia.org/wiki/...",
      "description": "Brief description of the article."
    }
  ]
}


💻 How to Run the Project

Step 1: Clone the Repository
git clone https://github.com/your-username/wikipedia-search-app.git

Step 2: Navigate to the Project Directory
cd wikipedia-search-app

Step 3: Open the Application

Open the index.html file in your browser.

No additional setup or installation is required.


📌 Concepts Practiced

Asynchronous JavaScript using fetch()
Promise handling with .then()
DOM manipulation using createElement()
Event handling with addEventListener()
Dynamic content rendering
Responsive web design with Bootstrap

🎯 Learning Outcomes

Through this project, the following concepts were strengthened:

API Integration in JavaScript
Real-time search functionality
Dynamic UI rendering
Responsive frontend development
User experience enhancement using loaders/spinners


🙋‍♂️ Author

Rakesh Bhukya
BCA Student | Aspiring Software Developer

GitHub: https://github.com/Rakesh62979
LinkedIn: www.linkedin.com/in/rakesh-bhukya-53821b264


📄 License

This project is licensed under the MIT License. Feel free to use and modify it for learning purposes.