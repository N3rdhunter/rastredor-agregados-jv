import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const TrackingButton = ({ isTracking, onPress }) => {
  return (
    <TouchableOpacity
      style={[styles.button, isTracking ? styles.stopButton : styles.startButton]}
      onPress={onPress}
    >
      <Text style={styles.buttonText}>
        {isTracking ? 'Stop Tracking' : 'Start Tracking'}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  startButton: {
    backgroundColor: '#4CAF50',
  },
  stopButton: {
    backgroundColor: '#F44336',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default TrackingButton;
