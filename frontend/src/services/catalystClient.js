/**
 * Zoho Catalyst Client SDK Wrapper & Simulated Backend Service
 * Emulates Catalyst DataStore, Auth, FileStore, Serverless Functions, & Notifications
 */

// Initial Seed Data for DataStore Tables
const INITIAL_DATASTORE = {
  Users: [
    { id: 'usr-p01', name: 'Eleanor Vance', email: 'patient@novaai.com', role: 'patient', phone: '+1 555-0192', bloodGroup: 'O+', age: 64, address: '42 Maple Street, Boston, MA' },
    { id: 'usr-d01', name: 'Dr. Aris Thorne', email: 'doctor@novaai.com', role: 'doctor', specialty: 'Cardiology', hospitalId: 'hosp-01', phone: '+1 555-0283', experienceYears: 14 },
    { id: 'usr-h01', name: 'St. Jude Memorial Hospital', email: 'hospital@novaai.com', role: 'hospital', city: 'Boston', bedsAvailable: 18, totalBeds: 120, emergencyStatus: 'Active' },
    { id: 'usr-ph01', name: 'MediQuick Pharmacy Hub', email: 'pharmacy@novaai.com', role: 'pharmacy', city: 'Boston', rating: 4.9, activeDeliveries: 4 },
    { id: 'usr-lab01', name: 'BioTech Diagnostics Lab', email: 'lab@novaai.com', role: 'laboratory', accreditation: 'CAP & CLIA Certified', homeCollection: true },
    { id: 'usr-amb01', name: 'Driver Marcus Vance', email: 'ambulance@novaai.com', role: 'ambulance', vehicleNo: 'AMB-BOSTON-911', vehicleType: 'Advanced Life Support (ALS)' },
    { id: 'usr-del01', name: 'Rider David Chen', email: 'delivery@novaai.com', role: 'delivery', vehicleType: 'Electric Scooter', status: 'On Route' },
    { id: 'usr-adm01', name: 'Catalyst Admin Portal', email: 'admin@novaai.com', role: 'admin', systemHealth: 'Optimal' }
  ],
  Appointments: [
    { id: 'apt-101', patientId: 'usr-p01', patientName: 'Eleanor Vance', doctorId: 'usr-d01', doctorName: 'Dr. Aris Thorne', specialty: 'Cardiology', date: '2026-07-31', time: '10:30 AM', status: 'Confirmed', type: 'In-Person', notes: 'Routine ECG checkup & blood pressure evaluation' },
    { id: 'apt-102', patientId: 'usr-p01', patientName: 'Eleanor Vance', doctorId: 'usr-d02', doctorName: 'Dr. Elena Rostova', specialty: 'Neurology', date: '2026-08-04', time: '02:00 PM', status: 'Scheduled', type: 'Video Consultation', notes: 'Migraine follow-up' }
  ],
  MedicalRecords: [
    { id: 'rec-201', patientId: 'usr-p01', title: 'Comprehensive Lipid Profile & Blood Panel', date: '2026-07-15', provider: 'BioTech Diagnostics Lab', type: 'Lab Report', summary: 'Cholesterol: 185 mg/dL (Normal), HDL: 55 mg/dL, Fasting Glucose: 92 mg/dL', fileUrl: '#', verified: true },
    { id: 'rec-202', patientId: 'usr-p01', title: 'Cardiac Echocardiogram Report', date: '2026-06-10', provider: 'St. Jude Memorial Hospital', type: 'Diagnostic Scan', summary: 'Ejection fraction 62%. Normal valvular anatomy.', fileUrl: '#', verified: true }
  ],
  Prescriptions: [
    { id: 'rx-301', patientId: 'usr-p01', doctorName: 'Dr. Aris Thorne', date: '2026-07-15', medicines: [
      { name: 'Dolo 650mg Tablet', dosage: '1 tablet after meals', frequency: 'Twice daily', duration: '5 days' },
      { name: 'Pantocid 40mg', dosage: '1 capsule before breakfast', frequency: 'Once daily', duration: '10 days' },
      { name: 'Atorva 10mg', dosage: '1 tablet bedtime', frequency: 'Once daily', duration: '30 days' }
    ], status: 'Active', pharmacyAssigned: 'MediQuick Pharmacy Hub' }
  ],
  PharmacyInventory: [
    { id: 'inv-401', name: 'Dolo 650mg Tablet', category: 'Analgesic & Antipyretic', stock: 1200, unitPrice: 2.50, rxRequired: false },
    { id: 'inv-402', name: 'Crocin Advance 500mg', category: 'Fever & Pain Relief', stock: 950, unitPrice: 2.00, rxRequired: false },
    { id: 'inv-403', name: 'Azithromycin 500mg', category: 'Antibiotic', stock: 340, unitPrice: 14.50, rxRequired: true },
    { id: 'inv-404', name: 'Pantocid 40mg', category: 'Antacid / GERD', stock: 680, unitPrice: 8.50, rxRequired: true },
    { id: 'inv-405', name: 'Combiflam Tablet', category: 'Pain & Inflammation', stock: 820, unitPrice: 3.50, rxRequired: false },
    { id: 'inv-406', name: 'Telmikind 40mg', category: 'Hypertension / BP', stock: 510, unitPrice: 9.00, rxRequired: true },
    { id: 'inv-407', name: 'Atorva 10mg', category: 'Cholesterol Control', stock: 430, unitPrice: 11.00, rxRequired: true }
  ],
  MedicineOrders: [
    { id: 'ord-501', patientId: 'usr-p01', patientName: 'Eleanor Vance', items: ['Dolo 650mg Tablet (Strip of 15)', 'Pantocid 40mg'], total: 11.00, status: 'Out for Delivery', deliveryDriver: 'Rider David Chen', etaMinutes: 14, address: '42 Maple Street, Boston' }
  ],
  LabTests: [
    { id: 'labt-601', testName: 'Complete Blood Count (CBC)', category: 'Hematology', price: 25.00, fastingRequired: true, TurnaroundTime: '12 Hours' },
    { id: 'labt-602', testName: 'HbA1c Diabetes Profile', category: 'Endocrinology', price: 35.00, fastingRequired: true, TurnaroundTime: '8 Hours' },
    { id: 'labt-603', testName: 'Thyroid Panel (T3, T4, TSH)', category: 'Endocrinology', price: 45.00, fastingRequired: false, TurnaroundTime: '24 Hours' }
  ],
  SOS_Alerts: [
    { id: 'sos-701', patientId: 'usr-p01', patientName: 'Eleanor Vance', location: '42 Maple Street, Boston, MA', condition: 'Severe Chest Discomfort & Shortness of Breath', timestamp: 'Just now', status: 'Dispatched', ambulanceAssigned: 'Driver Marcus Vance (AMB-BOSTON-911)', etaMinutes: 6 }
  ],
  InsuranceClaims: [
    { id: 'clm-801', policyNo: 'NC-INS-889421', patientName: 'Eleanor Vance', provider: 'StarCare Health Insurance', claimAmount: 1450.00, coverageType: 'Inpatient Hospitalization', status: 'Pre-Approved by Catalyst AI', approvedAmount: 1380.00, dateSubmitted: '2026-07-28' }
  ],
  WalletTransactions: [
    { id: 'tx-901', type: 'Credit', amount: 500.00, description: 'Health Wallet Top-up via Catalyst Pay', date: '2026-07-20', balance: 780.50 },
    { id: 'tx-902', type: 'Debit', amount: 45.00, description: 'Dr. Thorne Consultation Fee', date: '2026-07-15', balance: 280.50 }
  ]
};

class CatalystSDK {
  constructor() {
    this.projectId = '57871000000013025';
    this.region = 'US-East (Zoho Catalyst Cloud)';
    this.datastore = INITIAL_DATASTORE;
    this.currentRole = 'patient';
    this._saveDataStore();
  }

  _saveDataStore() {
    try {
      localStorage.setItem('novaai_catalyst_db', JSON.stringify(this.datastore));
    } catch (e) {
      console.error('DataStore save warning:', e);
    }
  }

  // --- Catalyst Auth ---
  async getCurrentUser() {
    const user = this.datastore.Users.find(u => u.role === this.currentRole);
    return user || this.datastore.Users[0];
  }

  setRole(role) {
    this.currentRole = role;
  }

  // --- Catalyst DataStore ---
  async getTable(tableName) {
    return this.datastore[tableName] || [];
  }

  async insertRow(tableName, rowData) {
    if (!this.datastore[tableName]) this.datastore[tableName] = [];
    const newRow = { id: `cat-${Date.now()}`, ...rowData };
    this.datastore[tableName].unshift(newRow);
    this._saveDataStore();
    return newRow;
  }

  async updateRow(tableName, id, updateData) {
    const table = this.datastore[tableName] || [];
    const index = table.findIndex(r => r.id === id);
    if (index !== -1) {
      table[index] = { ...table[index], ...updateData };
      this._saveDataStore();
      return table[index];
    }
    return null;
  }

  // --- Catalyst Serverless Functions ---
  async executeFunction(functionName, payload) {
    console.log(`[Catalyst Function Executed]: ${functionName}`, payload);
    if (functionName === 'ai_symptom_triage') {
      return {
        triageLevel: payload.symptoms?.toLowerCase().includes('chest') ? 'URGENT_EMERGENCY' : 'MODERATE',
        recommendation: payload.symptoms?.toLowerCase().includes('chest') 
          ? 'Immediate Emergency SOS Dispatch Recommended. Connecting with Cardiology On-Call.'
          : 'Schedule a Tele-consultation with Primary Care Physician. Rest and hydrate.',
        suggestedSpecialty: 'Cardiology'
      };
    }
    return { status: 'SUCCESS', response: 'Executed by Zoho Catalyst Serverless Node.js Runtime' };
  }

  // --- Catalyst Notifications & Push ---
  async sendPushNotification(recipientId, message) {
    console.log(`[Catalyst Push Notification -> User ${recipientId}]: ${message}`);
    return { delivered: true, timestamp: new Date().toISOString() };
  }
}

export const CatalystClient = new CatalystSDK();
