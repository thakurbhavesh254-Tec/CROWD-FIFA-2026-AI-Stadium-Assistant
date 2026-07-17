# ⚽ CROWD FIFA 2026 AI Stadium Assistant

Welcome to the **CROWD FIFA 2026 AI Stadium Assistant**, a state-of-the-art web application engineered to optimize crowd dynamics, wayfinding, accessibility, and emergency response for the FIFA World Cup 2026. This application is built as an interactive, highly responsive dashboard designed to serve three distinct personas: **Fans**, **Volunteers**, and **Stadium Organizers / Command Centers**.

---

## 🌟 Key Features

### 1. 🤖 AI Chat & Voice Assistant (`src/pages/AIAssistant.tsx`)
*   **Multilingual Support**: Supports English, Spanish, French, German, Arabic, Portuguese, Japanese, and Hindi.
*   **Real-time AI Chat**: Provides answers to complex stadium queries, ticket questions, food vendor wait times, and transportation options.
*   **Voice Control Simulation**: Text-to-speech readouts and voice-activation indicators for hands-free queries.

### 2. 🗺️ Wayfinding & Interactive Navigation (`src/pages/Navigation.tsx`)
*   **Multi-Level Maps**: Navigate Levels L1, L2, and L3.
*   **Interactive POI Filter**: Quickly locate seats, food/merchandise stalls, washrooms, medical stations, charging bays, and prayer areas.
*   **Bookmark Management**: Save frequently visited locations for fast access (e.g., your specific seat, parked gate).

### 3. 📊 Crowd Intelligence (`src/pages/CrowdIntelligence.tsx`)
*   **Real-Time Queue Gauges**: Visually represents waiting times and crowd densities (Low, Medium, High, Critical) across different stadium gates.
*   **Dynamic Recommendations**: AI-driven egress instructions that guide fans to alternate, less-congested gates.

### 4. 🚆 Multimodal Transport Planner (`src/pages/TransportPlanner.tsx`)
*   **Transit Options**: Compares Metro, Bus, Taxi, Rideshare, Walking, and Cycling.
*   **Green Metrics**: Automatically calculates travel duration, cost, and Carbon Footprint (kg CO₂).
*   **Eco Points Wallet**: Rewards fans with redeemable Eco Points for using green transportation options.

### 5. ♿ Accessibility Center (`src/pages/Accessibility.tsx`)
*   **Visual Corrections**: Integrates specialized color-blind filters (Deuteranopia, Protanopia, Tritanopia) directly via custom SVG color matrix overlay filters.
*   **Font Scaling**: Instantly increases text size globally for visually impaired users.
*   **Audio Assistance**: Toggles text-to-speech for screen-reader simulations.

### 6. 🤝 Volunteer Dashboard (`src/pages/VolunteerDashboard.tsx`)
*   **Real-Time Tasks**: A dedicated workspace for stadium volunteers to view and update tasks.
*   **Incident Logging**: Track and resolve medical, crowd control, and facility issues on the ground.

### 7. 🏟️ Organizer Dashboard (`src/pages/OrganizerDashboard.tsx`)
*   **Stadium Command Center**: Recharts visual analytics showing stadium occupancy, gate density profiles, and active incidents.
*   **System Controls**: Trigger emergency announcements or modify queue parameters.

### 8. 🚨 Emergency SOS & Help (`src/pages/EmergencyHelp.tsx`)
*   **Instant Dispatch**: Two-tap emergency reporting for Medical or Security incidents.
*   **SOS Live Tracking**: Live updates on volunteer/medical team ETA, and coordinates.

---

## 🏗️ System Architecture

The following diagram outlines how the React components and global states interact with each other inside the application:

```mermaid
graph TD
    %% Component Tree
    App["App.tsx (Main Coordinator & Theme/Accessibility States)"] --> Navbar["Navbar.tsx (Header & Notifications)"]
    App --> Footer["Footer.tsx (Quick Links & Navigation)"]
    App --> AIChat["AIChatWidget.tsx (Persistent Floating AI)"]
    App --> TicketModal["Ticket/QR Scanner Modal"]
    
    %% Pages Node
    App --> Pages["Active Page Router"]
    
    subgraph Pages ["Pages (Main Content Area)"]
        Home["Home.tsx (Match center & quick actions)"]
        Assistant["AIAssistant.tsx (Voice & Chat queries)"]
        Nav["Navigation.tsx (Wayfinding Map L1-L3)"]
        Crowd["CrowdIntelligence.tsx (Gate Congestion Gauges)"]
        Transport["TransportPlanner.tsx (Carbon & Eco-routes)"]
        Access["Accessibility.tsx (Color blind SVG matrix & text scale)"]
        Volunteer["VolunteerDashboard.tsx (Ground task manager)"]
        Organizer["OrganizerDashboard.tsx (Recharts analytics & metrics)"]
        SOS["EmergencyHelp.tsx (SOS dispatcher)"]
        About["About.tsx (Project information)"]
    end
    
    %% Shared States Flow
    classDef state fill:#4f46e5,stroke:#312e81,color:#fff;
    classDef comp fill:#0f172a,stroke:#3b82f6,color:#fff;
    
    class App,Pages,Home,Assistant,Nav,Crowd,Transport,Access,Volunteer,Organizer,SOS,About comp;
```

---

## 🔄 System Workflows

### 1. Multilingual AI Assistant Query Workflow
This workflow displays how a user's typed or spoken request gets processed, translated, and answered by the AI Stadium Assistant:

```mermaid
sequenceDiagram
    autonumber
    actor Fan as Fan / User
    participant App as App.tsx / State Coordinator
    participant AIA as AIAssistant.tsx
    participant Trans as Translation Module
    participant Brain as AI Stadium Knowledge Base

    Fan->>AIA: Inputs query (e.g. "Où sont les toilettes?")
    AIA->>App: Sends raw input & language detection request
    App->>Trans: Detect language and translate query to English
    Trans-->>App: English Translation ("Where are the washrooms?")
    App->>Brain: Search context for METLIFE Stadium L1 Washrooms
    Brain-->>App: Match found: "Near Section 112 & Section 140"
    App->>Trans: Translate response back to user's language (French)
    Trans-->>App: French Translation ("Près des sections 112 et 140")
    App->>AIA: Deliver localized text answer
    AIA->>Fan: Display message & trigger voice readback (TTS)
```

### 2. Emergency SOS Reporting & Dispatch Workflow
This workflow shows how a Fan triggers an SOS alarm, alerting the Organizer dashboard and dispatching a Volunteer to the incident location:

```mermaid
sequenceDiagram
    autonumber
    actor Fan as Fan (In Distress)
    participant SOS as EmergencyHelp.tsx (SOS Page)
    participant Organizer as OrganizerDashboard.tsx
    participant Volunteer as VolunteerDashboard.tsx (Ground Crew)

    Fan->>SOS: Presses "REQUEST MEDICAL AID" (SOS Alert)
    SOS->>Organizer: Add active Critical incident (Location: Sec 114 Row F)
    Note over Organizer: Organizer Dashboard triggers flash warning
    Organizer->>Volunteer: Append task to Ground Crew queue
    Note over Volunteer: Incident notification alerts volunteer phone
    Volunteer->>Volunteer: Accepts task & updates status to "In Progress"
    Volunteer-->>SOS: Broadcast GPS coordinates and ETA (e.g., 3 minutes)
    SOS-->>Fan: Displays "Help is on the way (ETA: 3m)" & Volunteer Contact
    Volunteer->>Fan: Arrives at Location, administers aid
    Volunteer->>Organizer: Marks Incident as "Resolved"
```

### 3. Intelligent Crowd Congestion & Egress Workflow
This workflow displays how stadium occupancy data updates the dashboards in real-time, prompting egress modifications:

```mermaid
sequenceDiagram
    autonumber
    participant Sensors as Gate Sensors / Turnstiles
    participant Organizer as OrganizerDashboard.tsx
    participant Crowd as CrowdIntelligence.tsx
    participant App as App.tsx (Global Notifications)
    actor Fan as Fan (Matchday App)

    Sensors->>Organizer: Transmit entry/exit rate (Gate B: 120 people/min)
    Note over Organizer: Organizer system detects Gate B waiting time exceeds 25 min
    Organizer->>App: Broadcast Egress Warning Alert
    App->>Fan: Pop-up notification: "🚨 Gate B Congested. Use Gate C or D"
    Fan->>Crowd: Opens Crowd Intelligence page to check alternatives
    Crowd-->>Fan: Displays visual gauge ("Gate B: Critical, Gate C: Low")
    Fan->>Fan: Redirects path to exit via Gate C
```

---

## 🛠️ Local Development & Setup

Follow these commands to get the application running locally on your computer:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (version 18+ recommended).

### Installation Steps
1. Clone or copy the project files to a local directory.
2. Open your terminal in the project directory.
3. Install the project dependencies:
   ```bash
   npm install
   ```
4. Start the local Vite development server:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to the URL provided in the terminal (typically `http://localhost:5173`).

---

## 🚀 Publishing to GitHub

Since this sandbox environment cannot directly run Git commands on Windows due to system constraints, we have provided an automated helper script `push_repo.bat` in the root folder of the project.

### Method 1: Using the Automated Script (Recommended)
1. Go to [GitHub](https://github.com/) and create a new repository named `CROWD-FIFA-2026-AI-Stadium-Assistant`. Do **not** initialize it with a README, license, or `.gitignore` (as these are already created).
2. Copy the repository URL (e.g., `https://github.com/your-username/CROWD-FIFA-2026-AI-Stadium-Assistant.git`).
3. Double-click the file `push_repo.bat` in the project root folder.
4. Paste your GitHub repository URL when prompted, then press **Enter**.
5. The script will initialize Git, commit all code, and push it directly to your GitHub repository!

### Method 2: Manual Terminal Commands
Alternatively, you can run these commands manually in your terminal/command prompt:

```bash
# 1. Initialize git
git init

# 2. Stage files
git add .

# 3. Create initial commit
git commit -m "Initial commit of CROWD FIFA 2026 AI Stadium Assistant"

# 4. Set branch to main
git branch -M main

# 5. Link your remote GitHub repository
git remote add origin https://github.com/your-username/your-repo-name.git

# 6. Push code to main
git push -u origin main
```
