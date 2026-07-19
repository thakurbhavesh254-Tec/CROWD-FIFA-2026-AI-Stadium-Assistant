# ⚽ CROWD FIFA 2026 AI Stadium Assistant

[![React](https://img.shields.io/badge/React-18.3-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-purple.svg)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-cyan.svg)](https://tailwindcss.com/)
[![Gemini AI](https://img.shields.io/badge/Google_Gemini-1.5_Flash-emerald.svg)](https://deepmind.google/technologies/gemini/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Welcome to the **CROWD FIFA 2026 AI Stadium Assistant**, a state-of-the-art web application engineered to optimize crowd dynamics, wayfinding, accessibility, multimodal transport, and emergency response for the FIFA World Cup 2026<sup>&reg;</sup>. 

This application serves as an interactive, highly responsive connected stadium ecosystem designed for three key personas: **Matchday Fans**, **Ground Volunteers**, and **Stadium Organizers / Command Center Personnel**.

---

## 🔗 Repository Details

- **GitHub Repository**: [thakurbhavesh254-Tec/CROWD-FIFA-2026-AI-Stadium-Assistant](https://github.com/thakurbhavesh254-Tec/CROWD-FIFA-2026-AI-Stadium-Assistant)
- **Host Stadium**: MetLife Stadium, East Rutherford, NJ (FIFA World Cup 2026 Final Venue)
- **Live Local URL**: `http://localhost:5173/`

---

## 🌟 Key Features & Persona Capabilities

### 1. 🤖 Multilingual AI Chat & Voice Assistant (`src/pages/AIAssistant.tsx` & `src/components/AIChatWidget.tsx`)
* **8 Languages Supported**: Instant switching between English (🇺🇸), Spanish (🇪🇸), French (🇫🇷), Portuguese (🇵🇹), German (🇩🇪), Arabic (🇸🇦), Hindi (🇮🇳), and Japanese (🇯🇵).
* **Gemini 1.5 Flash Integration**: Real-time natural language query processing for seat locations, food concession lines, gate queues, EV chargers, and emergency paths.
* **Smart Multilingual Fallback Engine**: Guarantees localized stadium guidance even when offline or without an active API key.
* **Announcement Translator**: Translates venue loudspeaker announcements into any selected language.
* **Audio Speech Reader**: Integrated Text-to-Speech (TTS) utilizing correct BCP 47 language tags (`es-ES`, `fr-FR`, `hi-IN`, `ja-JP`, etc.).

### 2. 🗺️ Wayfinding & Interactive Stadium Layout (`src/pages/Navigation.tsx`)
* **Multi-Level Maps**: Interactive SVG canvas for Levels **L1**, **L2**, and **L3**.
* **POI Filtering**: Filter waypoints by Category (*Seats, Food, Washrooms, Medical, Gates, Parking, Merch, VIP, Prayer, Charging*).
* **Dynamic Route Overlay**: Draws visual shortest-path vector routes from Gate C to selected points with distance and time telemetry.
* **Bookmark Manager**: Save seat numbers or entry gates for instant access.

### 3. 📊 Crowd Intelligence & Gate Queue Analytics (`src/pages/CrowdIntelligence.tsx`)
* **Real-Time Queue Gauges**: Live waiting time and density indicators (*Low, Medium, High, Critical*) for Gates A through E.
* **Heatmap Canvas**: Interactive visual heatmap overlay of crowd density hotspots.
* **Live Telemetry Loop**: Live background sync updating gate queues and timestamps every 10 seconds.
* **AI Egress Advice**: Recommends low-density gates (e.g. Gate C/D) to bypass congestion at Gate B.

### 4. 🚲 Multimodal Transit Planner (`src/pages/TransportPlanner.tsx`)
* **6 Transport Modes**: Metro (🚆), Bus (🚌), Rideshare (🚗), Taxi (🚖), Cycling (🚴 **Bike icon**), and Walking (🚶 **Footprints icon**).
* **Carbon Offset Calculator**: Calculates estimated kg CO₂ saved based on journey distance.
* **Eco Points Reward**: Earn green points for utilizing sustainable transport options.

### 5. 🌱 Sustainability & Eco Wallet (`src/pages/Sustainability.tsx`)
* **Green Points Wallet**: Log water refills at stadium bottle hubs to earn +50 Eco Points.
* **Rewards Store**: Redeem green points for commemorative cups, wrap combos, and merch discounts.
* **Refill Locator**: Track nearby hydration columns and smart recycling bins.

### 6. ♿ Inclusive Mobility & Accessibility (`src/pages/Accessibility.tsx`)
* **Color Blind Simulation**: Live SVG color matrix filters (*Deuteranopia, Protanopia, Tritanopia*).
* **Font Scaling**: Instant global switch between Standard and Large Text.
* **AI Screen Reader**: Audio layout description generator for visually impaired guests.
* **Elevator Status**: Real-time operating status of all elevator banks and wheelchair pickup bays.

### 7. 🤝 Volunteer Operations Center (`src/pages/VolunteerDashboard.tsx`)
* **Shift Task Dispatcher**: Manage tasks with status toggles (*Pending ➔ In Progress ➔ Completed*).
* **Incident Logging**: Dispatch medical, crowd control, and facility issues to the control room.
* **Lost & Found Log**: Register and track recovered property items.
* **Coordinator Chat**: Two-way messaging with automatic coordinator response simulation.

### 8. 🏟️ Organizer Command Center (`src/pages/OrganizerDashboard.tsx`)
* **Recharts Dashboard**: Visual line charts for visitor attendance flow and bar charts for gate volume distribution.
* **AI Operations Advisor**: One-click action triggers (*Deploy Shuttle Buses, Activate Reserve Gate Bays*).
* **Medical Dispatch Tracker**: Monitor active medical requests and response times.

### 9. 🚨 Emergency SOS System (`src/pages/EmergencyHelp.tsx`)
* **One-Click Panic Alarm**: Sends distress signal with seat coordinates to Command Center and initiates audio evacuation prompts.
* **Egress Safe Zones**: Pinpoints nearest ground-level exit corridors and Plaza Green A assembly area.
* **Hotlines Directory**: One-touch dialing (`tel:`) for stadium safety, medical, and fire dispatch.

### 10. 🎟️ Match Ticket Wallet & Gate Scanner (`src/components/QRCodeScanner.tsx`)
* **Interactive Ticket Card**: Displays match Details (USA vs ENG), category, gate, seat location, and high-res QR code.
* **Simulated Gate Camera Scanner**: Live scanning animation verifying ticket authenticity.

---

## 🏗️ System Architecture

The diagram below outlines how the React components, services, and state layers interact within the application:

```mermaid
graph TD
    %% Component Hierarchy
    App["App.tsx (Main Coordinator & Global States: DarkMode, Voice, Language)"] --> Navbar["Navbar.tsx (Header, Emergency Button & Notification Center)"]
    App --> Footer["Footer.tsx (Navigation Footer)"]
    App --> AIChat["AIChatWidget.tsx (Persistent Floating AI Assistant Widget)"]
    App --> TicketModal["QRCodeScanner.tsx (Match Ticket & Gate Scanner Modal)"]
    
    %% Pages Router
    App --> Pages["Active Page Renderer"]
    
    subgraph Pages ["Pages (Main Application Modules)"]
        Home["Home.tsx (Match Center & Live Stats Ticker)"]
        Assistant["AIAssistant.tsx (AI Assistant & Announcement Translator)"]
        Nav["Navigation.tsx (Interactive SVG Stadium Wayfinding Map)"]
        Crowd["CrowdIntelligence.tsx (Gate Analytics & Heatmap Canvas)"]
        Transport["TransportPlanner.tsx (Multimodal Transit & CO2 Calculator)"]
        Sustain["Sustainability.tsx (Eco Points Wallet & Refill Hubs)"]
        Access["Accessibility.tsx (Color blind SVG matrix & Audio Reader)"]
        Volunteer["VolunteerDashboard.tsx (Ground Task & Incident Log)"]
        Organizer["OrganizerDashboard.tsx (Recharts Command Analytics)"]
        SOS["EmergencyHelp.tsx (One-Touch SOS Panic Alarm)"]
        About["About.tsx (World Cup 2026 Host Cities Showcase)"]
    end

    %% Services Layer
    subgraph Services ["Core Services & Helpers"]
        AIService["aiService.ts (Gemini API & Smart Multilingual Fallback Engine)"]
        FormattedText["FormattedText.tsx (Clean Markdown Parser)"]
    end

    Assistant --> AIService
    AIChat --> AIService
    Assistant --> FormattedText
    AIChat --> FormattedText
```

---

## 🔄 System Workflows

### 1. Multilingual AI Assistant Query & Fallback Workflow
This workflow shows how user prompts in any language are processed via Gemini API or the smart multilingual fallback engine:

```mermaid
sequenceDiagram
    autonumber
    actor Fan as Matchday Fan
    participant UI as AIAssistant / AIChatWidget
    participant Service as aiService.ts
    participant Gemini as Google Gemini 1.5 Flash API
    participant Fallback as Smart Multilingual Engine

    Fan->>UI: Selects Language (e.g. Spanish 🇪🇸) & asks query
    UI->>Service: generateAIResponse(userMessage, history, "es")
    alt Valid Gemini API Key Available
        Service->>Gemini: POST generateContent (systemInstruction: "Respond in Spanish")
        Gemini-->>Service: Returns AI Response in Spanish
    else API Key Missing / Offline / Error
        Service->>Fallback: matchMultilingualFallback(query, "es")
        Fallback-->>Service: Matches keyword ("asiento", "puerta", "comida") & returns Spanish stadium facts
    end
    Service-->>UI: Returns formatted Markdown string
    UI->>UI: Render via FormattedText component
    UI->>Fan: Display response & trigger TTS Audio Readout (es-ES)
```

### 2. Emergency SOS Reporting & Volunteer Dispatch Workflow
This workflow illustrates how a fan's distress signal reaches the Organizer Dashboard and dispatches ground crew:

```mermaid
sequenceDiagram
    autonumber
    actor Fan as Fan (In Distress)
    participant SOS as EmergencyHelp.tsx
    participant Command as OrganizerDashboard.tsx
    participant Ground as VolunteerDashboard.tsx
    actor Volunteer as Ground Volunteer

    Fan->>SOS: Clicks "TRIGGER PANIC ALARM"
    SOS->>SOS: Play audio alert & display emergency exit Corridor 3
    SOS->>Command: Dispatch Critical Incident (Seat 114, Row F)
    Note over Command: Organizer Dashboard updates Active Medical KPI
    Command->>Ground: Create High-Priority Incident & Task
    Ground->>Volunteer: Notify Ground Volunteer with Seat Coordinates
    Volunteer->>Ground: Updates Task Status to "In Progress"
    Volunteer->>Fan: Arrives at Section 114 to administer aid
    Volunteer->>Ground: Marks Task as "Completed" & Incident "Resolved"
```

### 3. Intelligent Crowd Congestion & Egress Routing Workflow
This workflow details how gate queue telemetry updates crowd displays and routes fans away from congested gates:

```mermaid
sequenceDiagram
    autonumber
    participant Gate as Gate B Turnstiles
    participant Crowd as CrowdIntelligence.tsx
    participant App as App.tsx (Notifications Drawer)
    actor Fan as Matchday Fan

    Gate->>Crowd: Queue size surges to 245 (Wait time: 28 mins)
    Note over Crowd: Gate B density flagged as "Critical"
    Crowd->>App: Trigger Egress Warning Notification
    App->>Fan: Display Bell Notification: "🚨 Gate B Congested. Use Gate C or D"
    Fan->>Crowd: Opens Crowd Intelligence page & views Heatmap
    Crowd-->>Fan: Highlights Gate B (Red Heatspot) vs Gate C (Green - 3m wait)
    Fan->>Fan: Follows AI Routing recommendation to Gate C
```

### 4. Multimodal Transit & Carbon Offset Calculator Workflow
This workflow demonstrates how fans evaluate transport options and earn Eco Points:

```mermaid
sequenceDiagram
    autonumber
    actor Fan as Eco-Conscious Fan
    participant Planner as TransportPlanner.tsx
    participant Wallet as Sustainability.tsx

    Fan->>Planner: Opens Transport Planner & enters Distance (12 Miles)
    Planner->>Planner: Calculates Rideshare CO2 (4.8 kg) vs Metro CO2 (0.36 kg)
    Planner-->>Fan: Displays 6 transport modes (Metro, Bus, Rideshare, Taxi, Cycling 🚴, Walking 🚶)
    Fan->>Planner: Selects Metro (Train) as recommended route
    Fan->>Wallet: Logs Water Refill at Section 114 Hydration Hub
    Wallet-->>Fan: Awards +50 Eco Points to Ticket Wallet
```

---

## 💻 Tech Stack & Dependencies

- **Core Framework**: [React 18.3](https://reactjs.org/) + [TypeScript 5.5](https://www.typescriptlang.org/)
- **Build Tool**: [Vite 5.4](https://vitejs.dev/)
- **Styling**: [TailwindCSS 3.4](https://tailwindcss.com/) with Glassmorphism & HSL gradients
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Data Visualization**: [Recharts 2.12](https://recharts.org/)
- **AI Integration**: [Google Gemini API (v1beta)](https://deepmind.google/technologies/gemini/)
- **Testing**: [Vitest 2.0](https://vitest.dev/)

---

## 📁 Project Directory Structure

```
CROWD-FIFA-2026-AI-Stadium-Assistant/
├── public/
├── src/
│   ├── components/
│   │   ├── AIChatWidget.tsx         # Persistent floating AI chat widget
│   │   ├── Footer.tsx               # Application footer with navigation
│   │   ├── FormattedText.tsx        # Custom Markdown parser component
│   │   ├── LiveMatchWidget.tsx      # Live match score ticker widget
│   │   ├── Navbar.tsx               # Top navbar & notification center
│   │   └── QRCodeScanner.tsx        # Match ticket & gate scanner modal
│   ├── pages/
│   │   ├── About.tsx                # World Cup 2026 host cities showcase
│   │   ├── Accessibility.tsx        # Inclusive aids & colorblind matrix
│   │   ├── AIAssistant.tsx          # Multilingual AI support hub & translator
│   │   ├── CrowdIntelligence.tsx    # Live gate analytics & heatmap canvas
│   │   ├── EmergencyHelp.tsx        # SOS panic alarm & hotline directory
│   │   ├── Home.tsx                 # Matchday center & statistics ticker
│   │   ├── Navigation.tsx           # Interactive SVG wayfinding stadium map
│   │   ├── OrganizerDashboard.tsx   # Recharts command center dashboard
│   │   ├── Sustainability.tsx       # Eco Points wallet & refill hub locator
│   │   ├── TransportPlanner.tsx     # Multimodal travel & carbon calculator
│   │   └── VolunteerDashboard.tsx   # Ground crew tasks & incident logging
│   ├── services/
│   │   └── aiService.ts             # Gemini API integration & fallback engine
│   ├── test/
│   │   ├── aiAssistant.test.tsx     # Multilingual AI service unit tests
│   │   ├── App.test.tsx             # Application component tests
│   │   └── setup.ts                 # Vitest test setup
│   ├── types/
│   │   └── index.ts                 # TypeScript data models & interfaces
│   ├── App.tsx                      # Root application & global state provider
│   ├── index.css                    # Tailwind CSS tokens & colorblind filters
│   └── main.tsx                     # React application entrypoint
├── .env                             # Environment variables (VITE_GEMINI_API_KEY)
├── index.html                       # HTML5 entrypoint
├── package.json                     # NPM dependencies & scripts
├── push_repo.bat                    # Automated Git setup script
├── tailwind.config.js               # Tailwind custom color palettes
├── tsconfig.json                    # TypeScript compiler configuration
└── vite.config.ts                   # Vite bundler configuration
```

---

## 🚀 Local Development Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- [npm](https://www.npmjs.com/) (v9.0.0 or higher)

### Quick Start
1. **Clone the repository**:
   ```bash
   git clone https://github.com/thakurbhavesh254-Tec/CROWD-FIFA-2026-AI-Stadium-Assistant.git
   cd CROWD-FIFA-2026-AI-Stadium-Assistant
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open in Browser**:
   Navigate to `http://localhost:5173/` in your browser.

5. **Run Unit Tests**:
   ```bash
   npx vitest run
   ```

---

## 📜 License

Distributed under the **MIT License**. See `LICENSE` for more information.

&copy; 2026 **FIFA World Cup AI Stadium Assistant Project**. Jointly Hosted by USA 🇺🇸, Canada 🇨🇦, and Mexico 🇲🇽.
