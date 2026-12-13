🌿 NatureAI — AI Nature Guide

Explore nature. Learn about wildlife. Protect biodiversity.

NatureAI is a nature education web application designed to help users explore possible identifications of birds, plants, insects, and other animals from written observations.

The project aims to make nature learning more accessible through technology while encouraging wildlife conservation and responsible observation.

✨ Features

- Nature observations: Select a category and describe what you observed.
- Identification assistance: Designed to provide possible species candidates and explain identifying features.
- Educational information: Includes habitat information, interesting facts, and safety or conservation guidance.
- Input validation: Checks user submissions before processing them.
- Demo mode: Provides a clearly labelled demonstration response when the AI service is unavailable.
- Responsive interface: Built with HTML, CSS, and JavaScript for a user-friendly web experience.

🛠️ Technologies Used

- Python
- Flask
- HTML5
- CSS3
- JavaScript
- Hugging Face InferenceClient

🚀 Getting Started

Prerequisites

- Python 3
- pip
- Internet access for AI inference
- A Hugging Face token with the required inference access, if using the configured provider

Installation

1. Clone or download this repository.

2. Install the dependencies:
   
   pip install -r requirements.txt

3. Create a private configuration file named "hf_config.py" in the project root:
   
   HF_TOKEN = "YOUR_HUGGING_FACE_TOKEN"

4. Replace the placeholder with your own token. Never publish your token or commit "hf_config.py" to GitHub.

5. Start the application:
   
   python app.py

6. Open "http://127.0.0.1:5000" in your browser.

📁 Project Structure

AI_Nature_Guide/
├── app.py
├── hf_config.py
├── requirements.txt
├── .gitignore
├── README.md
├── templates/
│   └── index.html
└── static/
    ├── style.css
    └── script.js

⚠️ Current Limitations

- AI identification requires an accessible inference provider and may be affected by account credits, service availability, or usage limits.
- Demo mode provides a fixed educational response; it does not identify a species using AI.
- Written descriptions alone may not be sufficient for reliable species identification.
- NatureAI is an educational tool, not a substitute for expert identification or professional wildlife guidance.

🌱 Future Improvements

- Add image uploads for nature observations.
- Improve identification accuracy and uncertainty handling.
- Explore accessible AI inference providers.
- Add a database for saving observations.
- Improve accessibility and mobile usability.
- Expand conservation education resources.

🤝 Contributing

Contributions are welcome! You can help improve the interface, documentation, accessibility, testing, and nature education features.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test your changes.
5. Submit a pull request describing your contribution.

Please do not commit API tokens, passwords, or other private credentials.

📄 License

A license has not yet been selected. A license should be added before distributing the project as open-source software.

---

NatureAI — Learn about nature, one observation at a time.