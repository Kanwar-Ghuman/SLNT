export const userProfile = {
  name: 'Alex Rivera',
  age: 24,
  dob: 'March 12, 2001',
  bloodType: 'O+',
  weight: '165 lbs',
  height: "5'9\"",
  photo: null,
  conditions: [
    { id: '1', name: 'Autism Spectrum Disorder', severity: 'primary', icon: '🧠' },
    { id: '2', name: 'Non-verbal during stress', severity: 'critical', icon: '🔇' },
    { id: '3', name: 'Anxiety Disorder', severity: 'secondary', icon: '💭' },
    { id: '4', name: 'Sensory Processing Sensitivity', severity: 'secondary', icon: '👂' },
  ],
  allergies: ['Penicillin', 'Latex', 'Shellfish'],
  medications: [
    { name: 'Sertraline', dose: '50mg', frequency: 'Once daily' },
    { name: 'Lorazepam', dose: '0.5mg', frequency: 'As needed (anxiety)' },
  ],
  communicationPrefs: [
    { id: '1', instruction: 'Speak slowly and clearly', icon: '🗣️' },
    { id: '2', instruction: 'Avoid loud sudden noises', icon: '🔕' },
    { id: '3', instruction: 'Use simple, direct sentences', icon: '💬' },
    { id: '4', instruction: 'Allow extra response time', icon: '⏱️' },
    { id: '5', instruction: 'Do not touch without warning', icon: '✋' },
    { id: '6', instruction: 'Maintain calm environment', icon: '🌿' },
  ],
};

export const emergencyContacts = [
  {
    id: '1',
    name: 'Maria Rivera',
    relation: 'Mother',
    phone: '+1 (555) 234-5678',
    isPrimary: true,
    callable: true,
  },
  {
    id: '2',
    name: 'Dr. James Chen',
    relation: 'Primary Physician',
    phone: '+1 (555) 876-5432',
    isPrimary: false,
    callable: true,
  },
  {
    id: '3',
    name: 'Carlos Rivera',
    relation: 'Father',
    phone: '+1 (555) 345-6789',
    isPrimary: false,
    callable: true,
  },
  {
    id: '4',
    name: 'Sarah Thompson',
    relation: 'Therapist',
    phone: '+1 (555) 987-6543',
    isPrimary: false,
    callable: false,
  },
];

export const recentAlerts = [
  {
    id: '1',
    type: 'Medical',
    timestamp: '2 hours ago',
    location: 'Central Park, NYC',
    status: 'Resolved',
    responder: 'EMS Unit 4',
  },
  {
    id: '2',
    type: 'Police',
    timestamp: 'Yesterday, 3:42 PM',
    location: 'Broadway & 72nd St',
    status: 'Resolved',
    responder: 'NYPD Officer Martinez',
  },
  {
    id: '3',
    type: 'Medical',
    timestamp: '3 days ago',
    location: 'Home Address',
    status: 'Resolved',
    responder: 'EMS Unit 12',
  },
];

export const responderCards = [
  {
    id: '1',
    title: 'COMMUNICATION',
    color: '#FF9500',
    instructions: [
      'This person may be non-verbal',
      'Speak slowly and use simple words',
      'Allow 10-15 seconds to respond',
      'Use yes/no questions when possible',
    ],
  },
  {
    id: '2',
    title: 'APPROACH',
    color: '#34C759',
    instructions: [
      'Minimize sudden movements',
      'Maintain a calm demeanor',
      'Announce all actions before doing them',
      'Reduce crowd and noise if possible',
    ],
  },
  {
    id: '3',
    title: 'DO NOT',
    color: '#FF3B30',
    instructions: [
      'Do NOT restrain without necessity',
      'Do NOT make sudden physical contact',
      'Do NOT raise your voice',
      'Do NOT shine light directly in eyes',
    ],
  },
];

export const quickMessages = [
  { id: '1', text: 'I need medical help', icon: '🏥', color: '#FF3B30' },
  { id: '2', text: 'I cannot speak right now', icon: '🔇', color: '#FF9500' },
  { id: '3', text: 'Please call my emergency contact', icon: '📞', color: '#007AFF' },
  { id: '4', text: 'I am having a panic attack', icon: '💭', color: '#AF52DE' },
  { id: '5', text: 'I am not a threat', icon: '✋', color: '#34C759' },
  { id: '6', text: 'I need a quiet space', icon: '🤫', color: '#5AC8FA' },
];
