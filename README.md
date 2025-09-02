AI Product Recommendation App
Description

This React Native app provides personalized laptop and product recommendations using AI. It integrates OpenAI’s GPT-3.5-turbo model to analyze a product catalog and a user’s input query, then returns the top 3 matching items with details like brand, category, description, and price.

Features

- Text input for user queries
- AI-powered product recommendation generation
- Displays recommended products dynamically with full details
- Fallback mock data for offline or API quota limitations
- Built with React Native and Expo CLI

Setup Instructions

Requirements

- Node.js (v16+ recommended)
- npm
- Expo CLI (`npm install -g expo-cli`)

Installation

1. Clone the repo or download project files
2. Install dependencies: `npm install`
3. Add your OpenAI API key securely (see below)
4. Run the app locally: `npx expo start`

API Key Configuration

- Create a `.env` file in the root folder with:

```
OPENAI_API_KEY=your_openai_api_key_here
```

- Use a package like `react-native-dotenv` to load environment variables securely in development.

Project Structure

```
├─ api/
│   └─ aiAdvisor.js         # AI API integration and recommendation logic
├─ data/
│   ├─ catalog.json         # Product catalog in JSON
│   └─ catalog.js           # Exports catalog as JS array
├─ App.js                   # Main React Native component
├─ package.json             # Project dependencies and scripts
└─ README.md                # This file
```
How to Use

- Launch the app on Expo Go or simulator
- Enter a product-related query (e.g., "gaming laptop under 30000")
- Tap the “Get Recommendation” button
- View AI-generated product recommendations with details displayed

Notes

- The app uses GPT-3.5-turbo model for cost-effective AI inference
- For testing without API keys or quota, a mock recommendation function is included
- Large catalogs may increase prompt size and response latency
- Recommended to run locally with Expo CLI due to CORS limitations in browser Snack

Known Issues

- API quota limits may restrict usage during development
- Responses depend on AI model quality and current training data
- No multi-language support currently implemented

Contact

For questions or suggestions, please contact:

- Your Ravala Karthik
- Email: ravalakarthik123@gmail.com

