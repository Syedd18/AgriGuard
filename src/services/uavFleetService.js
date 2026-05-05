// UAV Fleet Service
class UAVFleetService {
  constructor() {
    this.fleet = [
      {
        id: 1,
        name: 'Drone-01',
        model: 'DJI Matrice 300',
        status: 'Active',
        battery: 85,
        location: { lat: 12.9716, lng: 77.5946 },
        lastMaintenance: '2024-01-15',
        flightHours: 245,
        maxAltitude: 7500,
        range: 50,
        health: 95,
        sensors: [{ name: 'Camera', status: 'Active' }, { name: 'GPS', status: 'Active' }],
      },
      {
        id: 2,
        name: 'Drone-02',
        model: 'DJI Phantom 4',
        status: 'Active',
        battery: 45,
        location: { lat: 12.9716, lng: 77.5946 },
        lastMaintenance: '2024-01-10',
        flightHours: 128,
        maxAltitude: 6000,
        range: 30,
        health: 85,
        sensors: [{ name: 'Camera', status: 'Active' }, { name: 'Lidar', status: 'Active' }],
      },
      {
        id: 3,
        name: 'Drone-03',
        model: 'Freefly Alta X',
        status: 'Maintenance',
        battery: 0,
        location: { lat: 12.9716, lng: 77.5946 },
        lastMaintenance: '2024-01-20',
        flightHours: 312,
        maxAltitude: 5000,
        range: 75,
        health: 60,
        sensors: [{ name: 'Camera', status: 'Inactive' }, { name: 'GPS', status: 'Active' }],
      },
      {
        id: 4,
        name: 'Drone-04',
        model: 'Auterion Skynode',
        status: 'Active',
        battery: 92,
        location: { lat: 12.9716, lng: 77.5946 },
        lastMaintenance: '2024-01-18',
        flightHours: 89,
        maxAltitude: 8000,
        range: 40,
        health: 98,
        sensors: [{ name: 'Camera', status: 'Active' }, { name: 'GPS', status: 'Active' }, { name: 'Thermal', status: 'Active' }],
      },
    ];
    this.faults = {};
    this.subscribers = [];
  }

  subscribe(callback) {
    this.subscribers.push(callback);
    return () => {
      this.subscribers = this.subscribers.filter(cb => cb !== callback);
    };
  }

  notifySubscribers() {
    this.subscribers.forEach(cb => cb([...this.fleet]));
  }

  getFleet() {
    return [...this.fleet];
  }

  getDroneById(id) {
    return this.fleet.find(d => d.id === id);
  }

  updateDroneStatus(id, status) {
    const drone = this.fleet.find(d => d.id === id);
    if (drone) {
      drone.status = status;
      this.notifySubscribers();
    }
    return drone;
  }

  updateDroneBattery(id, level) {
    const drone = this.fleet.find(d => d.id === id);
    if (drone) {
      drone.battery = Math.min(100, Math.max(0, level));
      this.notifySubscribers();
    }
    return drone;
  }

  updateDroneName(id, name) {
    const drone = this.fleet.find(d => d.id === id);
    if (drone) {
      drone.name = name;
      this.notifySubscribers();
      return { status: 'success', message: `Drone name updated to ${name}` };
    }
    return { status: 'error', message: 'Drone not found' };
  }

  updateDroneLocation(id, location) {
    const drone = this.fleet.find(d => d.id === id);
    if (drone) {
      drone.location = location;
      this.notifySubscribers();
    }
    return drone;
  }

  deactivateUAV(id) {
    const drone = this.fleet.find(d => d.id === id);
    if (drone) {
      drone.status = 'Inactive';
      this.notifySubscribers();
      return { status: 'success', message: `UAV ${id} deactivated` };
    }
    return { status: 'error', message: `UAV ${id} not found` };
  }

  reactivateUAV(id) {
    const drone = this.fleet.find(d => d.id === id);
    if (drone) {
      if (drone.health > 50) {
        drone.status = 'Active';
        this.notifySubscribers();
        return { status: 'success', message: `UAV ${id} reactivated` };
      } else {
        return { status: 'error', message: 'Drone health too low. Maintenance required.' };
      }
    }
    return { status: 'error', message: `UAV ${id} not found` };
  }

  reportFault(id, faultData) {
    const drone = this.fleet.find(d => d.id === id);
    if (drone) {
      if (!this.faults[id]) {
        this.faults[id] = [];
      }
      const fault = {
        id: Date.now(),
        ...faultData,
        reportedAt: new Date().toLocaleString(),
        status: 'Reported',
      };
      this.faults[id].push(fault);
      drone.health = Math.max(0, drone.health - 15);
      if (drone.health < 50) {
        drone.status = 'Maintenance';
      }
      this.notifySubscribers();
      return { status: 'success', fault };
    }
    return { status: 'error', message: `UAV ${id} not found` };
  }

  getFaults(id) {
    return this.faults[id] || [];
  }

  deactivateSensor(id, sensorName) {
    const drone = this.fleet.find(d => d.id === id);
    if (drone) {
      const sensor = drone.sensors.find(s => s.name === sensorName);
      if (sensor) {
        sensor.status = 'Inactive';
        drone.health = Math.max(0, drone.health - 10);
        this.notifySubscribers();
        return { status: 'success', message: `Sensor ${sensorName} deactivated` };
      }
    }
    return { status: 'error', message: `Sensor not found` };
  }

  getFleetStatus() {
    const statuses = {
      active: this.fleet.filter(d => d.status === 'Active').length,
      idle: this.fleet.filter(d => d.status === 'Idle').length,
      maintenance: this.fleet.filter(d => d.status === 'Maintenance').length,
    };
    return statuses;
  }

  getAverageBattery() {
    const total = this.fleet.reduce((sum, d) => sum + d.battery, 0);
    return Math.round(total / this.fleet.length);
  }

  getTotalFlightHours() {
    return this.fleet.reduce((sum, d) => sum + d.flightHours, 0);
  }

  getDronesNeedingMaintenance() {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    return this.fleet.filter(d => {
      const lastMaint = new Date(d.lastMaintenance);
      return lastMaint < thirtyDaysAgo || d.status === 'Maintenance';
    });
  }

  getLowBatteryDrones(threshold = 30) {
    return this.fleet.filter(d => d.battery < threshold);
  }

  scheduleMaintenanceForDrone(id, date) {
    const drone = this.fleet.find(d => d.id === id);
    if (drone) {
      drone.scheduledMaintenance = date;
    }
    return drone;
  }

  completeMaintenance(id) {
    const drone = this.fleet.find(d => d.id === id);
    if (drone) {
      drone.lastMaintenance = new Date().toISOString().split('T')[0];
      drone.status = 'Idle';
      drone.health = 100;
      this.notifySubscribers();
    }
    return drone;
  }

  getFleetMetrics() {
    return {
      totalDrones: this.fleet.length,
      status: this.getFleetStatus(),
      averageBattery: this.getAverageBattery(),
      totalFlightHours: this.getTotalFlightHours(),
      maintenanceNeeded: this.getDronesNeedingMaintenance().length,
      lowBattery: this.getLowBatteryDrones().length,
    };
  }
}

export const uavFleetService = new UAVFleetService();
