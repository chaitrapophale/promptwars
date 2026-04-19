# PulseArena 🎟️

**PulseArena** is a next-generation, AI-powered event management platform designed to provide a seamless, human-centered experience for event attendees, managers, and operational workers. Built with a premium glassmorphism aesthetic and real-time synchronization, PulseArena transforms how large-scale events are orchestrated.

![PulseArena Concept](public/globe.svg) <!-- Replace with actual screenshot later -->

## 🌟 Features

PulseArena uses a role-based architecture to deliver tailored experiences:

### 📱 For Attendees
* **Smart Navigation & Seating**: Interactive venue maps (powered by Google Maps API) with live seating availability.
* **Real-Time Crowd Intelligence**: Live heatmaps and dynamic routing suggestions to avoid congestion.
* **Interactive Venue Services**: Dedicated panels for Food, Parking, Washrooms, and Medical assistance with live updates.
* **AI Event Assistant**: A conversational AI that understands event context, crowd levels, and user intent to provide instant help.

### 🧠 For Managers (Command Center)
* **Live Status Dashboard**: Real-time crowd density monitoring and active alert tracking.
* **Proactive Insights**: AI-driven suggestions for staff reallocation based on crowd patterns and task completion rates.
* **Logistics & Budgeting**: Vendor management and real-time budget utilization tracking.
* **Emergency Protocols**: One-click global emergency activation with child safety zone toggles.

### 🛠️ For Workers (Operations Hub)
* **Real-Time Task Sync**: Dynamic task assignment and completion tracking.
* **Emergency Override UI**: Immediate visual alerts and protocol instructions during critical situations.

## 🛠️ Technology Stack

* **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
* **Language**: TypeScript
* **Styling**: Tailwind CSS (with custom Glassmorphism themes)
* **Mapping**: Google Maps API v2
* **Backend/State**: React Context (Real-time simulated, ready for Firebase)
* **AI Integration**: Google Generative AI (Gemini)

## 🚀 Deployment (Google Cloud Run Ready)

PulseArena is optimized for containerized deployment on Google Cloud Run (GCR). 

### Prerequisites
* Docker installed locally.
* Google Cloud CLI (`gcloud`) configured.

### Local Build & Run
```bash
# Install dependencies
npm install

# Build the standalone production version
npm run build

# Start the production server
npm run start
```

### Docker Deployment
The project includes a multi-stage `Dockerfile` optimized for Next.js.
```bash
# Build the Docker image
docker build -t pulsearena .

# Run the container locally
docker run -p 3000:3000 pulsearena
```

## ⚙️ Environment Variables

Copy the `.env.example` to `.env.local` and configure your API keys:
```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
```

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! 

## 📝 License
This project is open-source and available under the MIT License.
