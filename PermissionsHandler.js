import * as Location from 'expo-location';

class PermissionsHandler {
  // Request foreground location permissions
  async requestForegroundPermissions() {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      throw new Error('Foreground location permission not granted');
    }
    return status;
  }

  // Request background location permissions
  async requestBackgroundPermissions() {
    const { status } = await Location.requestBackgroundPermissionsAsync();
    if (status !== 'granted') {
      throw new Error('Background location permission not granted');
    }
    return status;
  }

  // Request all location permissions
  async requestAllPermissions() {
    await this.requestForegroundPermissions();
    await this.requestBackgroundPermissions();
  }

  // Check if foreground permissions are granted
  async checkForegroundPermissions() {
    const { status } = await Location.getForegroundPermissionsAsync();
    return status === 'granted';
  }

  // Check if background permissions are granted
  async checkBackgroundPermissions() {
    const { status } = await Location.getBackgroundPermissionsAsync();
    return status === 'granted';
  }
}
