import { format, subDays, subHours } from 'date-fns';

// Constants
export const TOXICITY_LEVELS = {
    SAFE: 'Safe',
    MODERATE: 'Moderate',
    SEVERE: 'Severe',
};

// Mock Agent Stats
export const AGENT_STATS = {
    callsToday: 42,
    avgToxicityScore: 12,
    flaggedIncidents: 3,
    stressLevel: 35, // 0-100
};

// Mock Manager Stats
export const MANAGER_STATS = {
    activeAgents: 18,
    totalCallsToday: 856,
    totalFlags: 24,
    avgTeamStress: 42,
};

// Mock Conversations (for Reports)
export const REPORTS_DATA = [
    {
        id: 'RPT-1001',
        agentName: 'John Doe',
        customerName: 'Alice Smith',
        date: subHours(new Date(), 2).toISOString(),
        duration: '12:45',
        maxToxicity: 85,
        status: 'Reviewed',
        severity: TOXICITY_LEVELS.SEVERE,
        summary: 'Customer used abusive language regarding billing dispute.',
    },
    {
        id: 'RPT-1002',
        agentName: 'John Doe',
        customerName: 'Robert Jones',
        date: subHours(new Date(), 5).toISOString(),
        duration: '08:20',
        maxToxicity: 45,
        status: 'Pending',
        severity: TOXICITY_LEVELS.MODERATE,
        summary: 'Customer expressed frustration with repeated transfers.',
    },
    {
        id: 'RPT-1003',
        agentName: 'Sarah Connor',
        customerName: 'Unknown Caller',
        date: subDays(new Date(), 1).toISOString(),
        duration: '05:15',
        maxToxicity: 92,
        status: 'Resolved',
        severity: TOXICITY_LEVELS.SEVERE,
        summary: 'Hate speech detected directed at agent ethnicity.',
    },
    // Add more as needed...
];

// Mock Chat History for Live Chat
export const LIVE_CHAT_MESSAGES = [
    { id: 1, sender: 'agent', text: 'Thank you for calling Support. How can I help you today?', timestamp: '10:00:05' },
    { id: 2, sender: 'customer', text: 'I need to cancel my subscription immediately.', timestamp: '10:00:15' },
    { id: 3, sender: 'agent', text: 'I can certainly help with that. May I ask why you are cancelling?', timestamp: '10:00:25' },
    { id: 4, sender: 'customer', text: 'Your service is absolute garbage and I hate your company!', timestamp: '10:00:35', toxicity: 75 },
];

export const WELLNESS_DATA = [
    { day: 'Mon', stress: 30, exposure: 15 },
    { day: 'Tue', stress: 45, exposure: 25 },
    { day: 'Wed', stress: 35, exposure: 20 },
    { day: 'Thu', stress: 60, exposure: 40 },
    { day: 'Fri', stress: 55, exposure: 35 },
    { day: 'Sat', stress: 20, exposure: 10 },
    { day: 'Sun', stress: 15, exposure: 5 },
];
