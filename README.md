# AI Trip Planner 🌍✈️

An intelligent travel planning assistant that helps users plan trips with AI. This project combines multiple APIs to provide itineraries, weather forecasts, and expense calculations.

## Features 🚀

- **Smart Trip Planning**: AI-powered itinerary creation
- **Weather Information**: Real-time forecasts for destinations
- **Place Search**: Details about locations and attractions
- **Currency Conversion**: Up-to-date exchange rates
- **Expense Calculator**: Estimate and track trip costs
- **Interactive Interface**: React-based web UI

## Tech Stack 💻

- **Backend**: Python
- **Frontend**: React
- **AI Integration**: OpenAI/Groq API
- **APIs Used**:
  - Google Places API
  - OpenWeatherMap API
  - Exchange Rate API
  - Foursquare API
  - Tavilay API

## Project Structure 📁

```
├── agent/                  # AI agent implementation
├── config/                 # Configuration files
├── exception/              # Exception handling
├── frontend/               # React frontend application
├── logger/                 # Logging functionality
├── notebook/               # Jupyter notebooks for experiments
├── prompt_library/         # AI prompt templates
├── tools/                  # Utility tools for various operations
└── utils/                  # Helper utilities
```

## Setup 🔧

### Backend

1. Clone the repository:
   ```bash
   git clone https://github.com/Sabarish-29/AI_Trip_Planner.git
   cd AI_Trip_Planner
   ```

2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

### Frontend

```bash
cd frontend
npm install
npm start
```

### Configuration

Create a `.env` file and add the required keys:

- OPENAI_API_KEY
- GROQ_API_KEY
- GOOGLE_API_KEY
- GPLACES_API_KEY
- FOURSQUARE_API_KEY
- TAVILAY_API_KEY
- OPENWEATHERMAP_API_KEY
- EXCHANGE_RATE_API_KEY

## Usage 📱

1. Start the backend:
   ```bash
   python main.py
   ```
2. Start the frontend (see setup above).
3. Enter your travel preferences and generate a plan.

## API Keys Setup 🔑

1. **Google Places API**: [Google Cloud Console](https://console.cloud.google.com/)
2. **OpenWeatherMap API**: [OpenWeatherMap](https://openweathermap.org/api)
3. **Exchange Rate API**: [Exchange Rate API](https://www.exchangerate-api.com/)
4. **OpenAI/Groq API**:
   - [OpenAI Platform](https://platform.openai.com/)
   - [Groq](https://console.groq.com/)

## Contributing 🤝

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License 📄

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Maintainer ✨

Sabarish S

- Email: sabarishsureshofficial@gmail.com
- GitHub: https://github.com/Sabarish-29

## Support 🧾

For bugs and feature requests, please [create an issue](https://github.com/Sabarish-29/AI_Trip_Planner/issues)
