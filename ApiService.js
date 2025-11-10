 import axios from 'axios';

// Mock server URL - replace with actual server URL
const API_BASE_URL = 'https://mock-server.example.com/api';

class ApiService {
  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  // Send location data to server
  async sendLocation(locationData) {
    try {
      const response = await this.client.post('/location', locationData);
      return response.data;
    } catch (error) {
      console.error('Error sending location:', error);
      throw error;
    }
  }

  // Get driver status
  async getDriverStatus(driverId) {
    try {
      const response = await this.client.get(`/driver/${driverId}/status`);
      return response.data;
    } catch (error) {
      console.error('Error getting driver status:', error);
      throw error;
    }
  }

  // Update driver status
  async updateDriverStatus(driverId, status) {
    try {
      const response = await this.client.put(`/driver/${driverId}/status`, { status });
      return response.data;
    } catch (error) {
      console.error('Error updating driver status:', error);
      throw error;
    }
  }
}

export default new ApiService();
