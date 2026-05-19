export const fetchDashboardData = async () => {
    // Simulating network delay
    await new Promise(resolve => setTimeout(resolve, 600));
  
    return {
      kpis: {
        totalProduction: {
          value: '12,482',
          trend: '+5.2% vs last shift',
          isPositive: true
        },
        activeMachines: {
          current: 42,
          total: 45
        },
        criticalAlerts: 3,
        oeeEfficiency: 87
      },
      productionOutput: [
        { name: '08:00', value: 300 },
        { name: '10:00', value: 450 },
        { name: '12:00', value: 350 },
        { name: '14:00', value: 500 },
        { name: '16:00', value: 650 },
        { name: '18:00', value: 550 },
      ],
      liveAlerts: [
        {
          id: 1,
          type: 'critical',
          title: 'CNC-04 Overheating',
          message: 'Temp exceeded 85°C. Cooling system failure suspected.',
          time: '2 mins ago'
        },
        {
          id: 2,
          type: 'warning',
          title: 'Press-02 Scheduled Maint.',
          message: 'Routine lubrication required in 2 hours.',
          time: '15 mins ago'
        },
        {
          id: 3,
          type: 'warning',
          title: 'Sensor Gateway Timeout',
          message: 'Zone C packet loss detected.',
          time: '1 hr ago'
        }
      ],
      machineStatus: [
        {
          id: 'CNC-Milling-01',
          status: 'Running',
          job: 'Gear Housing AI-6061',
          yield: '98.2%'
        },
        {
          id: 'CNC-Lathe-04',
          status: 'Error',
          job: 'Halted',
          yield: '--'
        },
        {
          id: 'Hydraulic-Press-02',
          status: 'Maintenance',
          job: 'Calibration',
          yield: 'N/A'
        },
        {
          id: 'Laser-Cutter-01',
          status: 'Running',
          job: 'Panel Cut C-Type',
          yield: '99.5%'
        }
      ]
    };
  };

export const fetchProductionData = async () => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return {
    kpis: {
      activeRuns: {
        value: '24',
        total: '/ 30 Machines',
        trend: '↗ +2 from last shift'
      },
      dailyTarget: {
        value: '8,450',
        unit: 'units',
        percent: 78,
        remaining: '2,350 units remaining to target'
      },
      workflowAlerts: {
        count: 2,
        alerts: [
          'Material shortage on Line B (ORD-089)',
          'Machine M-12 temp warning'
        ]
      }
    },
    workflows: [
      { id: 'ORD-092', product: 'Industrial Motor X-100', qty: 500, machine: 'Line A', status: 'In Progress', progress: 320, percent: 64 },
      { id: 'ORD-091', product: 'Circuit Board Assembly B', qty: 1200, machine: 'Line C', status: 'Quality Check', progress: 1150, percent: 95 },
      { id: 'ORD-089', product: 'Heavy Duty Gearbox V2', qty: 50, machine: 'Line B', status: 'Paused (Material)', progress: 12, percent: 24 },
      { id: 'ORD-094', product: 'Sensor Housing Y', qty: 2000, machine: 'Unassigned', status: 'Pending', progress: 0, percent: 0 },
    ]
  };
};

export const fetchInventoryData = async () => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return {
    kpis: {
      totalSku: { value: '1,240' },
      lowStock: { value: '12' },
      outOfStock: { value: '3' },
      monthlyConsumption: { value: '+5.2%', subtext: 'vs last month' }
    },
    inventory: [
      { id: '1', name: 'Industrial Processor ARM-v9', sku: 'PRC-9921', category: 'Spare Parts', stock: 450, reorder: 100, supplier: 'TechElectro Inc.', status: 'In Stock', icon: 'cpu' },
      { id: '2', name: 'Titanium Gear Assembly A4', sku: 'GR-T4-11', category: 'Raw Materials', stock: 24, reorder: 50, supplier: 'Metallurgy Corp', status: 'Low Stock', icon: 'settings' },
      { id: '3', name: 'Coolant Fluid C-Type (50L)', sku: 'CL-C-50L', category: 'Raw Materials', stock: 0, reorder: 10, supplier: 'ChemWorks Ltd.', status: 'Out of Stock', icon: 'droplet' },
      { id: '4', name: 'Conveyor Belt Module X', sku: 'CB-MOD-X', category: 'Finished Goods', stock: 85, reorder: 20, supplier: 'Internal Mfg', status: 'In Stock', icon: 'layers' },
      { id: '5', name: 'Heavy Duty Copper Wiring (100m)', sku: 'WR-CU-HD', category: 'Raw Materials', stock: 120, reorder: 30, supplier: 'Global Wire Co.', status: 'In Stock', icon: 'cable' }
    ]
  };
};

export const fetchSettingsData = async () => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return {
    general: {
      systemName: 'SmartFactory',
      unitIdentifier: 'Unit 04',
      systemLanguage: 'English (US)',
      timezone: 'UTC+01:00 (Central European Time)',
      targetOEE: 85,
      requireManagerApproval: true
    },
    machineParameters: {
      globalTemperatureLimit: 85,
      vibrationThreshold: 4.2,
      notifyShiftManagerAutomatically: true,
      iotDataPollingFrequency: 'Every 5 Seconds',
      automatedStatusReporting: true,
      standardRoutineInterval: 'Every 90 Days (Quarterly)'
    }
  };
};

export const fetchMachinesData = async () => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return {
    kpis: {
      totalMachines: { value: '142', trend: '↗ +3 provisioned this week' },
      healthy: { value: '128', subtext: '90.1% of total fleet' },
      maintenance: { value: '9', subtext: 'Scheduled within 48h' },
      critical: { value: '5', subtext: '⚠ Immediate action required' }
    },
    machines: [
      { id: 'CNC-Mille-001', type: '5-Axis Mill', model: 'Haas UMC-750', status: 'Running', temp: '42.5', vibration: '1.2', uptime: '14d 6h' },
      { id: 'LATH-042', type: 'Heavy Duty Lathe', model: 'Mazak Quick Turn', status: 'Spindle Fault', temp: '85.0', vibration: '4.8', uptime: '0d 0h', error: true, errorDetails: 'Sudden spindle torque drop detected. Possible drive belt failure or motor seizure.' },
      { id: 'ROBO-WLD-12', type: 'Welding Arm', model: 'Fanuc ArcMate', status: 'Running', temp: '60.2', vibration: '0.5', uptime: '45d 12h' },
      { id: 'PRESS-HYD-04', type: 'Hydraulic Press', model: 'Schuler 500T', status: 'Maintenance', temp: '--', vibration: '--', uptime: 'Offline' },
      { id: 'CNC-RTR-008', type: 'Gantry Router', model: 'Thermwood Model 45', status: 'Running', temp: '38.9', vibration: '2.1', uptime: '8d 2h' }
    ]
  };
};

export const fetchAnalyticsData = async () => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return {
    kpis: {
      availability: { value: 94, trend: '↗ +2.1% vs last week', isPositive: true },
      performance: { value: 88, trend: '↘ -1.5% vs last week', isPositive: false },
      quality: { value: 99, trend: '✓ On target', isPositive: true }
    },
    productionTrend: [
      { name: 'Mon', actual: 3200, target: 5000 },
      { name: 'Tue', actual: 3300, target: 5000 },
      { name: 'Wed', actual: 3100, target: 5000 },
      { name: 'Thu', actual: 6400, target: 5000 },
      { name: 'Fri', actual: 6600, target: 5000 },
      { name: 'Sat', actual: 6200, target: 5000 },
      { name: 'Sun', actual: 6800, target: 5000 },
    ],
    downtimeReason: [
      { name: 'Mech', value: 45 },
      { name: 'Elec', value: 20 },
      { name: 'Change', value: 15 },
      { name: 'Mat', value: 10 },
    ],
    leaderboard: [
      { id: 'CNC-014-A', status: 'Running', oee: '98.2%', uptime: '142h', output: '12,450' },
      { id: 'MILL-002-B', status: 'Running', oee: '95.4%', uptime: '138h', output: '8,200' },
      { id: 'PACK-088-C', status: 'Warning', oee: '82.1%', uptime: '110h', output: '45,100' },
      { id: 'LATHE-009-D', status: 'Down', oee: '45.0%', uptime: '24h', output: '1,200' },
    ],
    energy: {
      value: '4,280', unit: 'kWh', trend: '↑ +5% vs avg',
      data: [
        { name: '1', value: 100 },
        { name: '2', value: 120 },
        { name: '3', value: 90 },
        { name: '4', value: 180 },
        { name: '5', value: 150 },
        { name: '6', value: 210 },
      ]
    }
  };
};

export const fetchAlertsData = async () => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return {
    kpis: {
      total: 42,
      critical: 3,
      warnings: 12,
      info: 27
    },
    alerts: [
      {
        id: 1,
        type: 'critical',
        title: 'Spindle Overheating on CNC-014-A',
        time: '2 minutes ago',
        description: 'Temperature exceeded safety threshold (85°C). Automated cooling protocol initiated but manual inspection required immediately.',
        tags: ['MACHINING', 'CNC-014-A'],
        actions: [
          { label: 'View Details', primary: false },
          { label: 'Acknowledge', primary: true }
        ]
      },
      {
        id: 2,
        type: 'warning',
        title: 'Stock level low for Titanium Gaskets',
        time: '15 minutes ago',
        description: 'Current inventory (42 units) has fallen below the reorder point (50 units). Expected depletion in 3 days at current run rate.',
        tags: ['INVENTORY', 'BIN-T4'],
        actions: [
          { label: 'Reorder', primary: false }
        ]
      },
      {
        id: 3,
        type: 'info',
        title: 'Scheduled Maintenance Reminder',
        time: '1 hour ago',
        description: 'Routine calibration for Assembly Line B is scheduled for tomorrow at 06:00 AM.',
        tags: ['ASSEMBLY'],
        actions: [
          { label: 'Dismiss', primary: false }
        ]
      },
      {
        id: 4,
        type: 'critical',
        title: 'Network Gateway Timeout in Zone C',
        time: '2 hours ago',
        description: 'Connection lost to IoT sensors in Zone C. Production data logging is temporarily suspended.',
        tags: ['NETWORK', 'ZONE-C'],
        actions: [
          { label: 'Run Diagnostics', primary: false },
          { label: 'Restart Node', primary: true }
        ]
      },
      {
        id: 5,
        type: 'warning',
        title: 'Pressure Drop in Hydraulic Press #4',
        time: '3 hours ago',
        description: 'Minor pressure fluctuation detected below optimal operating range. System compensated automatically.',
        tags: ['MACHINING', 'PRESS-4'],
        actions: [
          { label: 'View Logs', primary: false },
          { label: 'Acknowledge', primary: true }
        ]
      },
      {
        id: 6,
        type: 'info',
        title: 'Shift Change Completed',
        time: '4 hours ago',
        description: 'Day shift handed over to night shift successfully. All handover logs have been submitted.',
        tags: ['PERSONNEL'],
        actions: [
          { label: 'View Logs', primary: false }
        ]
      }
    ],
    history: [
      { day: 'Mon', normal: 20, spike: 0 },
      { day: 'Tue', normal: 25, spike: 0 },
      { day: 'Wed', normal: 15, spike: 30 },
      { day: 'Thu', normal: 22, spike: 0 },
      { day: 'Fri', normal: 18, spike: 0 },
      { day: 'Sat', normal: 10, spike: 0 },
    ]
  };
};

export const fetchNetworkData = async () => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return {
    details: {
      ip: '10.0.0.1',
      mac: '00:1A:2B:3C:4D:5E',
      model: 'IndusRoute Pro X',
      location: 'Zone A - Server Rack 2'
    },
    metrics: {
      throughput: { value: '450', unit: 'Mbps', trend: '↗ +5% vs last hour', isPositive: true },
      latency: { value: '12', unit: 'ms', trend: '— Stable', isPositive: true },
      packetLoss: { value: '0.01', unit: '%', trend: '✓ Optimal range', isPositive: true }
    },
    traffic: [
      { time: '0m', downstream: 120, upstream: 80 },
      { time: '10m', downstream: 150, upstream: 90 },
      { time: '20m', downstream: 180, upstream: 110 },
      { time: '30m', downstream: 140, upstream: 85 },
      { time: '40m', downstream: 220, upstream: 130 },
      { time: '50m', downstream: 200, upstream: 120 },
      { time: '60m', downstream: 250, upstream: 140 }
    ],
    endpoints: [
      { id: 'CNC-04-Sens-A', type: 'Vibration Sensor', ip: '10.0.0.104', signal: 'Excellent', heartbeat: '2s ago' },
      { id: 'Robot-Arm-L2', type: 'Controller', ip: '10.0.0.112', signal: 'Good', heartbeat: '5s ago' },
      { id: 'Temp-Zone-B', type: 'Environment', ip: '10.0.0.105', signal: 'Fair', heartbeat: '1m ago' }
    ],
    config: {
      firmware: 'v2.4.1-stable',
      uptime: '14d 6h 22m',
      dns: {
        primary: '8.8.8.8',
        secondary: '1.1.1.1'
      }
    }
  };
};

export const fetchMachineDetail = async (id: string) => {
  await new Promise(resolve => setTimeout(resolve, 600));
  
  // Mock data for specific machine
  const machines: Record<string, any> = {
    'CNC-Mille-001': {
        id: 'CNC-Mille-001',
        type: '5-Axis Mill',
        model: 'Haas UMC-750',
        status: 'Running',
        lastMaintenance: '2026-04-12',
        operator: 'John Smith',
        specs: {
            spindleSpeed: '12,000 RPM',
            travelRange: '762 x 508 x 508 mm',
            powerConsumption: '15.2 kW',
            axisCount: '5-Axis',
            coolantCapacity: '208 Liters',
            toolCapacity: '40+1 Tools',
            maxTableLoad: '454 kg'
        },
        sensors: {
            temperature: [
                { time: '08:00', value: 38 },
                { time: '09:00', value: 42 },
                { time: '10:00', value: 45 },
                { time: '11:00', value: 43 },
                { time: '12:00', value: 41 },
                { time: '13:00', value: 42.5 }
            ],
            vibration: [
                { time: '08:00', value: 0.8 },
                { time: '09:00', value: 0.9 },
                { time: '10:00', value: 1.2 },
                { time: '11:00', value: 1.1 },
                { time: '12:00', value: 0.9 },
                { time: '13:00', value: 1.2 }
            ]
        },
        uptimeHistory: [
            { date: '2026-05-07', uptime: 98 },
            { date: '2026-05-08', uptime: 95 },
            { date: '2026-05-09', uptime: 100 },
            { date: '2026-05-10', uptime: 82 },
            { date: '2026-05-11', uptime: 99 },
            { date: '2026-05-12', uptime: 97 }
        ],
        jobLogs: [
            { id: 'JOB-992', part: 'Turbine Blade X-2', startTime: '2026-05-13 08:30', duration: '4h 12m', status: 'Completed' },
            { id: 'JOB-995', part: 'Valve Housing', startTime: '2026-05-13 13:00', duration: 'Running', status: 'Processing', progress: 62 }
        ]
    }
  };

  return machines[id] || {
    id: id,
    type: 'Industrial Asset',
    model: 'G-Series Engine',
    status: 'Running',
    lastMaintenance: '2026-05-01',
    operator: 'Operator Team',
    specs: {
        spindleSpeed: '8,500 RPM',
        travelRange: '500 x 400 x 400 mm',
        powerConsumption: '12.0 kW',
        axisCount: '3-Axis',
        coolantCapacity: '150 Liters',
        toolCapacity: '20 Tools',
        maxTableLoad: '300 kg'
    },
    sensors: {
        temperature: Array.from({length: 6}, (_, i) => ({ time: `${8+i}:00`, value: 35 + Math.random() * 10 })),
        vibration: Array.from({length: 6}, (_, i) => ({ time: `${8+i}:00`, value: 0.5 + Math.random() }))
    },
    uptimeHistory: Array.from({length: 6}, (_, i) => ({ date: `2026-05-0${7+i}`, uptime: 85 + Math.random() * 15 })),
    jobLogs: [
        { id: 'JOB-001', part: 'Component A', startTime: '2026-05-13 09:00', duration: '2h 30m', status: 'Completed' }
    ]
  };
};


  
