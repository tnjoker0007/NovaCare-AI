# NovaCare AI - Zoho Catalyst Integration & Deployment Guide

NovaCare AI is designed with a **Catalyst-First Architecture**. It leverages Zoho Catalyst's serverless ecosystem for all core backend services.

## Supported Zoho Catalyst Services

1. **Catalyst Authentication**:
   - Role-Based Access Control (RBAC) supporting 8 roles: Patient, Doctor, Hospital, Pharmacy, Laboratory, Ambulance Driver, Delivery Partner, and Platform Administrator.
2. **Catalyst DataStore**:
   - Relational tables storing Users, Appointments, MedicalRecords, Prescriptions, PharmacyInventory, MedicineOrders, LabTests, SOS_Alerts, InsuranceClaims, and WalletTransactions.
3. **Catalyst FileStore**:
   - Encrypted document store for digital lab reports (PDFs), echocardiogram scans, and insurance claim receipts.
4. **Catalyst Serverless Functions**:
   - Node.js runtime functions for AI symptom pre-screening, emergency auto-dispatch math, and insurance claim pre-authorization.
5. **Catalyst Push Notifications**:
   - Real-time mobile/browser push notifications for SOS alerts, delivery status, and medication reminders.
6. **Catalyst Cron & Scheduled Jobs**:
   - Automated daily triggers for patient pill reminders and low stock alerts in pharmacy inventory.

---

## Local Development Setup

1. **Install Frontend Dependencies**:
   ```bash
   cd frontend
   npm install
   ```

2. **Launch Local Dev Server**:
   ```bash
   npm run dev
   ```
   The application will be accessible at `http://localhost:3000`.

---

## Deploying to Zoho Catalyst Production

1. **Install Catalyst CLI**:
   ```bash
   npm install -g zcatalyst-cli
   ```

2. **Authenticate with Zoho Account**:
   ```bash
   catalyst login
   ```

3. **Initialize Project & Link App**:
   ```bash
   catalyst use novacare-ai-catalyst-prod-01
   ```

4. **Build Production Assets & Deploy**:
   ```bash
   cd frontend
   npm run build
   catalyst deploy
   ```

Upon completion, Catalyst CLI will provide your live hosting domain (e.g. `https://novacare-ai.catalystserverless.com`).
