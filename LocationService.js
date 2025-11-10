import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';
import ApiService from './ApiService';

const LOCATION_TASK_NAME = 'background-location-task';

class LocationService {
  constructor() {
    this.isTracking = false;
    this.driverId = 'driver-123'; // Mock driver ID - replace with actual
    this.speedLimit = 60; // km/h - limite padrão
    this.lastPosition = null;
    this.lastSpeed = 0;
    this.speedWarningShown = false;
  }

  // Request location permissions
  async requestPermissions() {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      throw new Error('Location permission not granted');
    }

    const { status: backgroundStatus } = await Location.requestBackgroundPermissionsAsync();
    if (backgroundStatus !== 'granted') {
      throw new Error('Background location permission not granted');
    }
  }

  // Start location tracking
  async startTracking() {
    try {
      await this.requestPermissions();

      // Reset speed tracking variables
      this.lastPosition = null;
      this.lastSpeed = 0;
      this.speedWarningShown = false;

      // Define the background task
      TaskManager.defineTask(LOCATION_TASK_NAME, async ({ data, error }) => {
        if (error) {
          console.error('Location task error:', error);
          return;
        }
        if (data) {
          const { locations } = data;
          const location = locations[0];
          if (location) {
            await this.sendLocationToServer(location);
            this.checkSpeedLimit(location);
          }
        }
      });

      // Start location updates
      await Location.startLocationUpdatesAsync(LOCATION_TASK_NAME, {
        accuracy: Location.Accuracy.High,
        timeInterval: 5000, // Update every 5 seconds
        distanceInterval: 10, // Or when moved 10 meters
        showsBackgroundLocationIndicator: true,
      });

      this.isTracking = true;
      console.log('Location tracking started');
    } catch (error) {
      console.error('Error starting tracking:', error);
      throw error;
    }
  }

  // Stop location tracking
  async stopTracking() {
    try {
      await Location.stopLocationUpdatesAsync(LOCATION_TASK_NAME);
      this.isTracking = false;
      console.log('Location tracking stopped');
    } catch (error) {
      console.error('Error stopping tracking:', error);
      throw error;
    }
  }

  // Send location to server
  async sendLocationToServer(location) {
    try {
      const locationData = {
        driverId: this.driverId,
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        timestamp: new Date().toISOString(),
        accuracy: location.coords.accuracy,
        speed: this.lastSpeed, // Include calculated speed
      };

      await ApiService.sendLocation(locationData);
      console.log('Location sent to server:', locationData);
    } catch (error) {
      console.error('Error sending location to server:', error);
    }
  }

  // Check speed limit and show warnings
  checkSpeedLimit(location) {
    if (!this.lastPosition) {
      this.lastPosition = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        timestamp: location.timestamp || new Date().getTime()
      };
      return;
    }

    const currentTime = location.timestamp || new Date().getTime();
    const timeDiff = (currentTime - this.lastPosition.timestamp) / 1000; // segundos

    if (timeDiff > 0) {
      // Calcular distância usando fórmula de Haversine
      const R = 6371; // Raio da Terra em km
      const dLat = (location.coords.latitude - this.lastPosition.latitude) * Math.PI / 180;
      const dLon = (location.coords.longitude - this.lastPosition.longitude) * Math.PI / 180;
      const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(this.lastPosition.latitude * Math.PI / 180) * Math.cos(location.coords.latitude * Math.PI / 180) *
        Math.sin(dLon/2) * Math.sin(dLon/2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
      const distance = R * c; // km

      // Calcular velocidade em km/h
      const speed = (distance / timeDiff) * 3600;
      this.lastSpeed = speed;

      console.log(`Velocidade atual: ${speed.toFixed(1)} km/h`);

      // Verificar limite de velocidade
      if (speed > this.speedLimit && !this.speedWarningShown) {
        this.showSpeedWarning(speed);
        this.speedWarningShown = true;
      } else if (speed <= this.speedLimit && this.speedWarningShown) {
        this.speedWarningShown = false;
        console.log('Velocidade normalizada');
      }
    }

    // Atualizar última posição
    this.lastPosition = {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
      timestamp: currentTime
    };
  }

  // Show speed warning (adapted for React Native)
  showSpeedWarning(speed) {
    console.warn(`⚠️ VELOCIDADE ALTA: ${speed.toFixed(1)} km/h (Limite: ${this.speedLimit} km/h)`);

    // In React Native, you might want to show a notification or alert
    // For now, we'll just log it. You can integrate with push notifications later
    Alert.alert(
      'Alerta de Velocidade!',
      `Velocidade atual: ${speed.toFixed(1)} km/h - Limite excedido!`,
      [{ text: 'OK' }]
    );
  }

  // Get current location (for foreground use)
  async getCurrentLocation() {
    try {
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      return location;
    } catch (error) {
      console.error('Error getting current location:', error);
      throw error;
    }
  }

  // Get current speed
  getCurrentSpeed() {
    return this.lastSpeed;
  }

  // Check if speed warning is active
  isSpeedWarningActive() {
    return this.speedWarningShown;
  }
}

export default new LocationService();
