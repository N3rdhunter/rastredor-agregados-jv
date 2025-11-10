import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const SpeedDisplay = ({ speed, warning }) => {
  return (
    <View style={[styles.container, warning && styles.warningContainer]}>
      <Text style={[styles.speedText, warning && styles.warningText]}>
        Velocidade: {speed.toFixed(1)} km/h
      </Text>
      {warning && (
        <Text style={styles.warningMessage}>
          ⚠️ LIMITE EXCEDIDO!
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#e8f5e8',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  warningContainer: {
    backgroundColor: '#ffebee',
    borderColor: '#f44336',
    borderWidth: 2,
  },
  speedText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2e7d32',
  },
  warningText: {
    color: '#d32f2f',
  },
  warningMessage: {
    fontSize: 14,
    color: '#d32f2f',
    fontWeight: 'bold',
    marginTop: 5,
  },
});

export default SpeedDisplay;
