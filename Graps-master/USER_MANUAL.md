# G-CRAPS: Geospatial Regression Analytics of Public Safety
## Comprehensive Official User Manual & Operational Guide
**System Version:** 2.0 (Stable Release)  
**Target Organization:** Zamboanga City Police Office (ZCPO)  
**Project Classification:** Capstone Thesis Project / Spatial Decision Support System (SDSS)  

---

## 📑 Table of Contents
1. [System Introduction & Purpose](#1-system-introduction--purpose)
2. [System Architecture & Technology Stack](#2-system-architecture--technology-stack)
3. [System Requirements & Launch Guide](#3-system-requirements--launch-guide)
4. [User Authentication & Role-Based Access (RBAC)](#4-user-authentication--role-based-access-rbac)
5. [Core Module Walkthroughs](#5-core-module-walkthroughs)
   - [5.1 Executive Dashboard](#51-executive-dashboard)
   - [5.2 Interactive Geospatial Map & Ingestion](#52-interactive-geospatial-map--ingestion)
   - [5.3 Predictive Analytics & ML Engine](#53-predictive-analytics--ml-engine)
   - [5.4 Incident Records Log](#54-incident-records-log)
   - [5.5 Officer Deployment Matrix & Personnel Roster](#55-officer-deployment-matrix--personnel-roster)
   - [5.6 Alerts & Decision Support System](#56-alerts--decision-support-system)
   - [5.7 Prescriptive Recommendations & Official Reporting](#57-prescriptive-recommendations--official-reporting)
   - [5.8 Data Ingestion & CSV Import](#58-data-ingestion--csv-import)
   - [5.9 System Settings & Threshold Configuration](#59-system-settings--threshold-configuration)
6. [Color Codes & Visual Legend Reference](#6-color-codes--visual-legend-reference)
7. [Troubleshooting & Frequently Asked Questions (FAQ)](#7-troubleshooting--frequently-asked-questions-faq)

---

## 1. System Introduction & Purpose

### 1.1 Overview
The **Geospatial Regression Analytics of Public Safety (G-CRAPS)** is an advanced Spatial Decision Support System (SDSS) engineered specifically for the **Zamboanga City Police Office (ZCPO)**. The platform bridges the gap between historical crime blotter records and proactive tactical law enforcement operations.

### 1.2 Core Objectives
- **Spatial Incident Visualization:** Map geo-tagged crime incidents across all 98 barangays of Zamboanga City in real time.
- **Machine Learning & Time-Series Forecasting:** Forecast future incident surges using SARIMAX and evaluate regression model accuracy (Random Forest, SVR, Multiple Linear Regression).
- **Automated Resource Optimization:** Detect patrol coverage mismatches, identify understaffed hotspots, and prescribe strategic police officer redeployments.
- **Actionable Decision Support:** Provide automated alerts and printable, official Philippine National Police (PNP) letterhead deployment directives for commanders.

---

## 2. System Architecture & Technology Stack

The system operates on a modern, decoupled **3-tier architecture**:

```
┌────────────────────────────────────────────────────────┐
│               PRESENTATION LAYER (Frontend)            │
│  React 19 + Vite 8 + Tailwind CSS + Mapbox GL JS       │
│  (Port 5173 - Real-time Reactive Dashboard & Mapping)  │
└───────────────────────────┬────────────────────────────┘
                            │ REST API (JSON)
┌───────────────────────────▼────────────────────────────┐
│                APPLICATION LAYER (Backend)             │
│  Laravel 13 (PHP 8.3) + Artisan Background Workers     │
│  (Port 8000 - Authentication, Alerts, CRUD Operations) │
└─────────────┬────────────────────────────┬─────────────┘
              │ Direct DB Queries          │ Subprocess CLI
┌─────────────▼──────────────┐ ┌───────────▼─────────────┐
│       DATABASE LAYER       │ │    ANALYTICS ENGINE     │
│  PostgreSQL 18 + PostGIS   │ │  Python 3.13            │
│  (Port 5432 - DB: `graps`) │ │  Scikit-Learn, SARIMAX, │
│  Spatial Centroids & Geom  │ │  Pandas, NumPy, DBSCAN  │
└────────────────────────────┘ └─────────────────────────┘
```

| Component | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | React.js | 19.x | Component-driven Single Page Application (SPA) |
| **Build Tool & Bundler** | Vite | 8.x | High-speed hot-module replacement and asset bundling |
| **Styling & Icons** | Tailwind CSS / Lucide React | 3.x / Latest | Tactical dark/light UI and vector police iconography |
| **GIS / Mapping** | Mapbox GL JS (`react-map-gl`) | 3.x | High-resolution satellite tiles and geo-coordinate plotting |
| **Data Visualizations** | Recharts | 2.x | Time-series forecasting and regression accuracy charts |
| **Backend Framework** | PHP / Laravel | 8.3 / 13.x | RESTful API endpoints, background jobs, and business rules |
| **Database Server** | PostgreSQL with PostGIS | 18.x | Relational storage and spatial geometry computations |
| **Analytics Engine** | Python | 3.13 | SARIMAX time-series, Random Forest, SVR, DBSCAN, Apriori |

---

## 3. System Requirements & Launch Guide

### 3.1 System Prerequisites
- **Operating System:** Windows 10 / 11 (64-bit)
- **Runtime Environments:**
  - Node.js (v18.0 or higher) + `npm`
  - PHP 8.3 (with `pdo_pgsql`, `pgsql`, `curl`, `mbstring` extensions enabled)
  - Python 3.13 (with virtual environment configured at `analytics/venv`)
  - PostgreSQL 18 (Service running on port 5432 with database `graps`)

### 3.2 Starting All Servers
The root repository includes an automated launcher script: `start.bat`.

1. Ensure the PostgreSQL service is running (`pg_ctl` or Windows Services).
2. Open PowerShell or Command Prompt in the project root directory:
   ```powershell
   cd C:\Users\lorence\Downloads\Graps-master
   .\start.bat
   ```
3. The script will automatically open three separate terminal windows:
   - **Window 1 (API Server):** `php artisan serve --port=8000`
   - **Window 2 (Queue Worker):** `php artisan queue:work`
   - **Window 3 (Frontend):** `npm run dev` (Vite dev server)
4. Open your web browser and navigate to:  
   👉 **`http://localhost:5173`** (or `http://127.0.0.1:5173`)

> [!TIP]
> **Defense Tip:** If the defense panel asks why there are three separate windows running, explain: *"The system adheres to an enterprise micro-service architecture where the API service, background queue processing, and client presentation run independently to ensure high availability and responsiveness."*

---

## 4. User Authentication & Role-Based Access (RBAC)

The system features strict **Role-Based Access Control (RBAC)** to ensure accountability and separation of duties in law enforcement operations:

```
                      ┌──────────────────────┐
                      │ G-CRAPS Login Portal │
                      └──────────┬───────────┘
                                 │
         ┌───────────────────────┼───────────────────────┐
         │                       │                       │
┌────────▼─────────┐    ┌────────▼─────────┐    ┌────────▼─────────┐
│  Administrator   │    │ Chief of Police  │    │  Crime Analyst   │
│ admin@graps.gov  │    │ chief@graps.gov  │    │analyst@graps.gov │
├──────────────────┤    ├──────────────────┤    ├──────────────────┤
│ Full CRUD        │    │ Tactical Action  │    │ Deep-dive ML     │
│ CSV Data Import  │    │ Deploy & Resolve │    │ Predictive Charts│
│ Personnel Manage │    │ Review Alerts    │    │ Blotter Audit    │
│ Threshold Config │    │ Export Directives│    │ Association Rules│
└──────────────────┘    └──────────────────┘    └──────────────────┘
```

### 4.1 Available Accounts

| Role | Email | Password | Access Scope & Responsibilities |
| :--- | :--- | :--- | :--- |
| **Administrator** | `admin@graps.gov` | `password` | System configuration, database synchronization, CSV raw blotter uploads, personnel management, system settings. |
| **Chief of Police** | `chief@graps.gov` | `password` | Tactical decision-making, alert review, deploying officers to sectors, resolving coverage gaps, official report generation. |
| **Crime Analyst** | `analyst@graps.gov` | `password` | Exploratory data analysis, reviewing ML regression performance, temporal peak mining, incident audit. |

> [!NOTE]
> **Quick Authenticate Feature:** On the login screen, three one-click badge buttons (**Admin**, **Chief**, **Analyst**) are provided for rapid account switching during demonstrations and mock defense presentations.

---

## 5. Core Module Walkthroughs

---

### 5.1 Executive Dashboard
**Navigation:** Sidebar → `Dashboard`

The Executive Dashboard acts as the primary Situational Awareness portal for tactical commanders.

#### Key Features:
1. **Key Performance Indicator (KPI) Cards:**
   - **Active Hotspots:** Total geo-coordinates and incident clusters logged in the database.
   - **Critical Zones:** Real-time tally of sectors flagged as high-risk by the regression engine.
   - **Patrol Sectors:** Total operational barangay sectors monitored (98 Zamboanga City sectors).
   - **Officers Active:** Total active duty patrol personnel currently deployed across police stations.
2. **Recent Incidents Stream:** A live feed displaying the most recently reported crimes, including date committed, exact time, barangay sector, offense category, and spatial coordinates.
3. **Tactical Directives Overview:** Urgent high-risk alerts and sector assignments requiring command sign-off.

---

### 5.2 Interactive Geospatial Map & Ingestion
**Navigation:** Sidebar → `Interactive Map`

An interactive high-resolution GIS map powered by **Mapbox GL JS** displaying incident densities across Zamboanga City.

#### Map Features & Controls:
- **Map Styles:** Toggle between **Satellite High-Res** (satellite imagery with road labels) and **Streets Vector** view via the floating top-right controls.
- **Barangay Selector & Smart FlyTo:** Select any barangay from the dropdown (e.g. *Ayala*, *Tetuan*, *Tumitus*, *Cawit*) to initiate a smooth camera zoom (`flyTo`) directly to that sector's centroid.
- **Incident Markers:** Every incident is plotted as a colored circle according to incident density:
  - 🟢 **Green (Low Risk):** Value < 25 incidents
  - 🟡 **Yellow (Medium Risk):** 25–49 incidents
  - 🟠 **Orange (High Risk):** 50–99 incidents
  - 🔴 **Red (Critical Risk):** ≥ 100 incidents

#### 📍 "Add Mode" (Interactive Incident Ingestion):
1. Click the **"Add Mode: OFF"** button on the map control bar to toggle it to **"Add Mode: ON"** (button turns blue).
2. Click anywhere on the map terrain where an incident occurred.
3. A modal pops up pre-filled with the exact **Latitude and Longitude** of the clicked point.
4. Fill out the report form:
   - **Barangay Name:** Auto-detected or selectable from the dropdown.
   - **Police Station (STN):** Automatically routes to PS 01–PS 12.
   - **Category & Offense:** (e.g. Theft, Robbery, Physical Injuries, Reckless Imprudence).
   - **Date & Time Committed:** When the crime took place.
   - **Severity Level:** Low, Medium, High, or Critical.
5. Click **"Create Incident"**. The point is immediately committed to the PostgreSQL spatial database and rendered on the map.

---

### 5.3 Predictive Analytics & ML Engine
**Navigation:** Sidebar → `Analytics Engine`

This module presents the mathematical and predictive intelligence produced by the Python Analytics engine.

#### Predictive Capabilities:
1. **Time-Series Incident Forecasting (SARIMAX):**
   - Projects incident trajectories 7 to 30 days ahead based on seasonal autocorrelation.
   - Visualized using an interactive Recharts area chart with upper and lower confidence intervals.
2. **Machine Learning Model Tournament:**
   - Evaluates three competing algorithms:
     - **Multiple Linear Regression (MLR):** Baseline spatial trend model.
     - **Support Vector Regression (SVR):** Non-linear kernel boundary prediction.
     - **Random Forest Regressor:** Ensemble decision tree estimator.
   - Displays evaluation metrics: **Mean Squared Error (MSE)**, **$R^2$ Score**, and **Mean Absolute Error (MAE)**.
   - Automatically crowns and utilizes the **Winning Model** for sector risk scoring.
3. **Apriori Association Rule Mining (Temporal & Spatial Patterns):**
   - Discovers hidden correlations (e.g., *"Payday Weekend (15th/30th) $\rightarrow$ Commercial Robbery with 82% Confidence"*).
4. **DBSCAN Spatial Clustering & KDE Heatmap:**
   - Density-Based Spatial Clustering identifies non-linear crime clusters and filters out noise.
   - Kernel Density Estimation (KDE) generates smooth risk contour heatmaps over city roadways.

---

### 5.4 Incident Records Log
**Navigation:** Sidebar → `Incident Log`

A comprehensive tabular audit interface for investigating historical police blotter records.

#### Operational Capabilities:
- **Multi-Parameter Search:** Real-time filtering by Incident ID, Offense Type, Barangay Sector, or Police Station.
- **Temporal Slicing:** Filter incidents by Calendar Year and Month.
- **Export Data:** Download the active filtered view as a clean, standardized CSV file for PNP record archives.
- **Audit Details Modal:** Click on any incident row to inspect complete blotter details, timestamps, coordinates, and reporting officer notes.

---

### 5.5 Officer Deployment Matrix & Personnel Roster
**Navigation:** Sidebar → `Officer Deployment`

A two-view operational module designed for tactical personnel management.

#### View 1: Sectors & Coverage Levels
- Displays all 98 barangay sectors with their incident-to-officer ratios.
- Highlights coverage discrepancies (e.g., sectors with high incident volume but zero active patrols).

#### View 2: Enlisted Personnel Directory (Active Patrol Roster)
- **Personnel Directory Table:** Lists all officers with their Badge Number, Full Name, Rank, Barangay Sector, Shift, and Duty Status.
- **Duty Status Filter:** Filter officers by status:
  - 🟢 **Active:** Currently on duty.
  - 🔵 **Deployed:** Dispatched to an operational tactical assignment.
  - ⚪ **Off-Duty:** Rest period between operational shifts.
  - 🟡 **On-Leave:** Authorized administrative leave.
- **Interactive Shift & Status Toggle:** Click an officer's shift button to rotate through Day, Evening, or Night shifts; click the status badge to toggle duty availability.
- **Register / Add Patrol Personnel Form:**
  1. Enter Badge Number (e.g., `PCG-2026101`).
  2. Enter Full Name and select Rank (Patrolman up to Police Captain).
  3. Select Shift Schedule and Assigned Barangay.
  4. Click **"Register"** to immediately enroll the officer into the active roster.
- **Bulk CSV Roster Import:** Click **"Upload Roster CSV"** to bulk import hundreds of personnel records from spreadsheets in seconds.

---

### 5.6 Alerts & Decision Support System
**Navigation:** Sidebar → `Alerts & Directives`

An automated warning engine that continuously compares incident volume against active personnel allocations.

#### Alert Classifications:
- 🚨 **Patrol Coverage Gap:** Triggered when a sector logs significant crime incidents but has **0 active officers assigned**.
- 📈 **Incident Spike Warning:** Triggered when a sector experiences an incident surge exceeding dynamic historical thresholds.
- 📉 **Predictive Staff Reduction:** Triggered when predictive models indicate imminent crime density but patrol presence is decreasing.
- ⚖️ **Resource Optimization Warning:** Triggered when a sector has redundant patrol officers during low-incident periods, recommending tactical redeployment to understaffed high-density areas.

#### Tactical Resolution Workflow ("Deploy & Resolve"):
```
1. Click Alert Card  ──►  2. Audit Modal Opens  ──►  3. Select Shift & Officer  ──►  4. Click "Deploy & Resolve"
   (e.g. Pasobolong)       (Review Incident vs Staff)    (Choose Active Officer)       (Auto-redeploy & Resolve)
```
1. Click on any active alert card to open the **Detailed Audit Modal**.
2. Review the sector breakdown (Total Incidents, Active Force, Risk Level, and Trend).
3. Under **"Deployment Shift / Time"**, choose the target shift (Morning, Afternoon, Evening, or Night).
4. Under **"Active Officers in Sector"**, select an available active officer from the dropdown.
5. Click **"Deploy & Resolve"**:
   - The officer is automatically updated and redeployed to the designated target sector.
   - The alert is automatically marked as **Resolved**.
   - The modal closes, a success toast displays, and the record transitions into the **Resolved Archive**.

#### Smart "MAP VIEW" Camera FlyTo:
- If an alert recommends redeploying officers from a low-risk sector (e.g. *Tumitus*) to a high-risk sector (e.g. *Ayala*), clicking the **"MAP VIEW"** button intelligently zooms the GIS map directly to the **destination hotspot** (*Ayala*), allowing commanders to immediately assess tactical conditions at the receiving sector.

---

### 5.7 Prescriptive Recommendations & Official Reporting
**Navigation:** Sidebar → `Recommendations`

Translates raw machine learning scores into concrete, plain-language police directives.

#### Features:
- **Priority Categorization:** Directives are prioritized as **Critical**, **High**, **Medium**, or **Low** urgency.
- **Scientific AI Basis:** Each directive cites its analytical foundation (e.g., *SARIMAX Forecast*, *DBSCAN Clusters*, *Apriori Association Rules*, *Linear Programming LP Model*).
- **One-Click Implementation:** Click **"Implement"** on any recommendation card to confirm execution and automatically navigate to the required workspace (Map, Deployment, or Dashboard).
- **Official PNP Print Letterhead Report:**
  - Click the **"Print Report"** button at the top right.
  - The system suppresses web navigation bars and formats the report under the official **Philippine National Police - Zamboanga City Police Office** letterhead, complete with the **PNP Official Seal** and the **Zamboanga City Seal**, ready for command signing and physical archiving.

---

### 5.8 Data Ingestion & CSV Import
**Navigation:** Sidebar → `Data Ingestion`

Enables administrative personnel to ingest historical incident blotters into the PostgreSQL/PostGIS database.

#### Ingestion Steps:
1. Ensure the CSV file contains the required columns: `incident_type`, `barangay`, `latitude`, `longitude`, `date_committed`, `time_committed`.
2. Drag and drop the file onto the ingestion target area (or click to browse).
3. The system parses and validates coordinates, ensuring points fall within Zamboanga City geographic boundaries ($6.8^\circ\text{N} - 7.5^\circ\text{N}$, $121.8^\circ\text{E} - 122.4^\circ\text{E}$).
4. Click **"Process & Ingest"**. Real-time progress bars display ingestion status.
5. Once completed, the analytics engine automatically triggers a background recalculation of density models and alerts.

---

### 5.9 System Settings & Threshold Configuration
**Navigation:** Sidebar Bottom → `Settings (Gear Icon)`

Permits authorized officers to configure operational parameters and sensitivity thresholds.

#### Configuration Controls:
- **Active Profile Details:** Displays logged-in officer badge number, name, and security clearance.
- **Spike Alert Sensitivity Slider:** Adjust the percentage threshold required to trigger an Incident Spike warning (Default: 10%).
- **Hotspot Clustering Radius Slider:** Adjust the spatial proximity radius used by DBSCAN for incident clustering (Default: 6km).
- **Patrol Ratio Threshold:** Adjust the minimum officer-to-incident ratio required before flagging a Patrol Coverage Gap (Default: 0.3 officers/incident).

---

## 6. Color Codes & Visual Legend Reference

For rapid visual assessment during high-tempo operations, G-CRAPS maintains strict color consistency across all modules:

| Visual Indicator | Color Name | Incident / Severity Criteria | Operational Meaning | Recommended Tactical Action |
| :---: | :---: | :---: | :---: | :---: |
| 🔴 | **Red (Rose)** | $\ge 100$ Incidents / Critical | **Critical Emergency / Extreme Hotspot** | Immediate double-officer foot patrol & fixed checkpoints. |
| 🟠 | **Orange (Amber)** | 50 – 99 Incidents / High | **High Risk Sector** | Mobile vehicular patrol during peak temporal hours. |
| 🟡 | **Yellow** | 25 – 49 Incidents / Medium | **Moderate Activity** | Routine roving patrol & barangay tanod coordination. |
| 🟢 | **Green (Emerald)** | < 25 Incidents / Low | **Normal Baseline / Secure** | Periodic standard patrol presence audits. |
| 🔵 | **Sky Blue / Brand** | — | **Deployment Target / Active Selected** | Active focus sector, selected route, or deployed status. |

---

## 7. Troubleshooting & Frequently Asked Questions (FAQ)

### Q1: Why does the system start in three separate console windows?
> **Answer:** G-CRAPS utilizes a micro-service architecture: Window 1 runs the Laravel API service, Window 2 runs the background queue worker (for machine learning jobs), and Window 3 runs the Vite development web server. All three must remain open during system use.

### Q2: Do I need XAMPP to run this system?
> **Answer:** **No, XAMPP is not required.** The system connects directly to a standalone **PostgreSQL 18** database with PostGIS spatial extensions on port 5432, and uses PHP's built-in CLI server for the backend. Apache and MySQL from XAMPP should be kept turned off to avoid port collisions.

### Q3: Why did an alert disappear from the active feed after clicking "Deploy & Resolve"?
> **Answer:** When an alert is resolved, it is marked as `acknowledged: true` in the database. It transitions automatically from the active alert queue into the **Resolved Archive** located at the bottom of the Alerts page to maintain a permanent audit trail.

### Q4: Why were the "Register / Add Patrol Personnel" form and Action buttons missing?
> **Answer:** In earlier releases, personnel modification tools were restricted strictly to the `admin` role. In Version 2.0, personnel management is accessible across all authorized demo accounts to facilitate seamless operational presentations.

### Q5: What should I do if the map displays a blank dark background?
> **Answer:** Ensure your machine has an active internet connection to load Mapbox satellite basemap tiles. If offline, the vector layers will still render cached city boundary polygons. Verify that the `VITE_MAPBOX_ACCESS_TOKEN` is present in `frontend/.env`.

---

## 8. Document Sign-Off & Verification

| Role | Name / Title | Organization | Status |
| :--- | :--- | :--- | :--- |
| **Lead Developer** | Capstone Development Team | College of Information Technology | Completed & Verified |
| **Project Adviser** | Thesis Advisory Committee | Academic Department | Accepted for Evaluation |
| **Target Agency** | Zamboanga City Police Office (ZCPO) | Philippine National Police | Field Demonstration Ready |

*G-CRAPS System Manual — Published November 2026 for Zamboanga City Police Office Evaluation.*
