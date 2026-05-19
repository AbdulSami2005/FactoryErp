# Software Requirements Specification (SRS)

## 1. Introduction

### 1.1 Purpose
The purpose of this document is to outline the software requirements for the "Unit 04 - Industrial ERP" web application. It describes the functional and non-functional requirements, features, and overall architecture of the system.

### 1.2 Scope
Unit 04 is a web-based Industrial Enterprise Resource Planning (ERP) dashboard designed to help manufacturing and industrial businesses manage their operations. The software provides real-time visibility into production lines, machine statuses, inventory levels, critical alerts, and network infrastructures.

### 1.3 Intended Audience
This document is intended for product managers, software developers, UI/UX designers, and stakeholders involved in the development and deployment of the Industrial ERP system.

## 2. Overall Description

### 2.1 Product Perspective
The system is a Single Page Application (SPA) built using React. It is designed to be responsive, fast, and feature real-time updates for its data components. Wait times or page reloads should be minimized to provide an optimal monitoring experience for factory floor usage.

### 2.2 User Classes and Characteristics
- **Operators**: Need quick access to machine status and alerts.
- **Production Managers**: Utilize analytics, production statistics, and inventory controls to optimize resource allocation.
- **IT/Maintenance Personnel**: Focus on network statuses and critical warnings related to software or hardware faults.
- **System Administrators**: Require access to configuration panels and user management.

## 3. System Features

### 3.1 Dashboard (Overview)
- **Description**: A comprehensive top-level view of operations.
- **Features**:
  - Live production metrics (Overall Equipment Effectiveness (OEE)).
  - Quick widgets to navigate to main modules (Production, Machines, Alerts).
  - List of recent live and active system alerts.

### 3.2 Production Management
- **Description**: Displays metrics specific to production throughput.
- **Features**:
  - Graphical representation of output volume.
  - Tracking of active work orders with progress bars.
  - Shift-based efficiency metrics.

### 3.3 Machine Tracking
- **Description**: Detailed tracking of individual machine health and status.
- **Features**:
  - List and grid view of machines indicating status (Running, Maintenance, Error).
  - Filtering by status.
  - Interactive tooltip notifications for critical errors and hardware faults allowing quick diagnostic insights.

### 3.4 Inventory Management
- **Description**: Module for tracking parts and stock.
- **Features**:
  - Tabular list of inventory items showing Stock levels, Reorder Points, and Suppliers.
  - Status indicators (In Stock, Low Stock, Out of Stock).
  - Editing capability per item to update quantities, details, and associated data via a modal window.

### 3.5 Analytics & Reporting
- **Description**: A historical data viewer for deeper insights.
- **Features**:
  - Data visualizations of past trends.
  - Customizable date ranges for insights comparison.

### 3.6 Alerts & Notifications
- **Description**: A central hub to monitor issues that need active intervention.
- **Features**:
  - Warning and Critical alert categorization.
  - Status management (Resolved vs Active alerts).

### 3.7 Network Monitoring
- **Description**: Monitors IT equipment crucial for the automated processes.
- **Features**:
  - Connectivity status for edge devices, routers, server components.
  - Signal strength or latency indicators.

### 3.8 General Settings
- **Description**: System configuration and preferences.
- **Features**:
  - System configuration setup.
  - User and permission management (Mockup layout).
  - Aesthetic configuration (e.g., Theme/Notifications preferences).

## 4. Administration & Security

### 4.1 Administration
- **Description**: Role-Based Access Control and user administration.
- **Features**:
  - List of active operators/users with current role and module permissions.
  - Ability for administrators to change user roles (e.g., Admin, Supervisor, Operator) and grant access to specific system modules (Dashboard, Production, Machines, Inventory, Analytics, Settings).
  - Feature to securely invite new operators via email, defining their role and initial module permissions which they inherit upon logging in. Generates a secure virtual link for testing in the demo environment.

### 4.2 Security & Authentication
- Google Firebase Authentication with Single Sign-On (Google Login).
- Firestore database for user profiles, roles, permissions, and invite metadata.
- Robust Firebase Security Rules preventing impersonation or privilege escalation, with "shadow update" protection.
- Data access is scoped accurately based on user role (`admin`, `supervisor`, `operator`).

### 4.3 Administrator Dashboard
- **Description**: High-level view for administrators outlining system health.
- **Features**:
  - Topline metrics on Active Node Sessions, Network Security Score, Failed Access Attempts, and Identity Server Health.
  - Recent Security Events log displaying access attempts and privilege changes with associated IP telemetry.
  - Real-time System Infrastructure Health bars showing status of Auth Services, Database Instances, and Edge Gateways.

## 5. Non-Functional Requirements

### 5.1 Performance
- The application should load the dashboard in under 3 seconds on standard broadband connections.
- Dashboard animations should run continuously smoothly at 60 FPS.

### 5.2 Usability
- The UI must utilize recognized industry standards for iconography (via Lucide React).
- The transition between routes must be seamless with smooth fade-in animations via `motion/react`.
- The dashboard interface should use high-contrast and intuitive color-coding (e.g., Red for errors, Green for normal operation).

### 5.3 Architecture
- The frontend is built on **React 18** with **Vite**.
- **Tailwind CSS** handles utility-based styling and responsive layout behaviors.
- **React Router v6** manages structural navigation.

### 5.4 Security
- Security is offloaded to the integrated Identity Providers and Firebase Authentication, ensuring JWT-based access control and strict Firestore security rules per Section 4.2.

## 6. Deployment Information
The application outputs as static files ready for deployment on static web hosting surfaces or cloud storage configurations capable of fronting SPAs.
