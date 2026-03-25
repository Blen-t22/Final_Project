
export interface TrafficData {
  time: string;
  normal: number;
  malicious: number;
}

export interface Alert {
  id: string;
  time: string;
  source: string;
  type: string;
  severity: 'critical' | 'suspicious' | 'info';
  status: 'resolved' | 'pending';
}

export interface FirewallRule {
  id: string;
  ip: string;
  action: 'BLOCK' | 'ALLOW';
  protocol: 'TCP' | 'UDP' | 'ICMP';
  status: 'Active' | 'Inactive';
}

export interface AIDetection {
  id: string;
  type: string;
  prediction: 'Safe' | 'Attack' | 'Suspicious';
  confidence: number;
}

export interface VPNUser {
  id: string;
  user: string;
  ip: string;
  connectedTime: string;
  status: 'Active' | 'Inactive';
}

export const mockTrafficData: TrafficData[] = [
  { time: '00:00', normal: 400, malicious: 20 },
  { time: '04:00', normal: 300, malicious: 15 },
  { time: '08:00', normal: 600, malicious: 45 },
  { time: '12:00', normal: 800, malicious: 30 },
  { time: '16:00', normal: 700, malicious: 80 },
  { time: '20:00', normal: 500, malicious: 25 },
  { time: '23:59', normal: 450, malicious: 10 },
];

export const mockAlerts: Alert[] = [
  { id: '1', time: '10:45', source: '192.168.1.23', type: 'Suspicious traffic detected', severity: 'suspicious', status: 'pending' },
  { id: '2', time: '10:52', source: '45.12.33.1', type: 'Port scan detected', severity: 'critical', status: 'pending' },
  { id: '3', time: '11:05', source: '10.0.0.5', type: 'Possible brute force attack', severity: 'critical', status: 'pending' },
  { id: '4', time: '11:20', source: 'User1', type: 'VPN user connected', severity: 'info', status: 'resolved' },
];

export const mockFirewallRules: FirewallRule[] = [
  { id: '1', ip: '192.168.1.12', action: 'BLOCK', protocol: 'TCP', status: 'Active' },
  { id: '2', ip: '10.0.0.5', action: 'ALLOW', protocol: 'UDP', status: 'Active' },
  { id: '3', ip: '172.16.0.44', action: 'BLOCK', protocol: 'TCP', status: 'Inactive' },
];

export const mockAIDetections: AIDetection[] = [
  { id: '221', type: 'Normal', prediction: 'Safe', confidence: 98 },
  { id: '222', type: 'DDoS', prediction: 'Attack', confidence: 95 },
  { id: '223', type: 'Port Scan', prediction: 'Suspicious', confidence: 90 },
  { id: '224', type: 'Brute Force', prediction: 'Attack', confidence: 88 },
];

export const mockVPNUsers: VPNUser[] = [
  { id: '1', user: 'User1', ip: '10.0.0.2', connectedTime: '1 hr', status: 'Active' },
  { id: '2', user: 'User2', ip: '10.0.0.3', connectedTime: '15 min', status: 'Active' },
];

export const mockLogs = [
  { time: '10:45', source: '192.168.1.10', destination: 'Server', protocol: 'TCP', status: 'Allowed' },
  { time: '10:46', source: '192.168.1.45', destination: 'Server', protocol: 'TCP', status: 'Blocked' },
  { time: '10:47', source: '10.0.0.5', destination: 'Gateway', protocol: 'UDP', status: 'Allowed' },
  { time: '10:48', source: '172.16.0.1', destination: 'Server', protocol: 'ICMP', status: 'Allowed' },
];
