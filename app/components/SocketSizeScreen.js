import React, { useState } from 'react';
import { View, FlatList, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { Svg, Polygon } from 'react-native-svg';
import socketSizes from './socket_sizes.json';

const SocketSizeScreen = () => {
  const [showKey, setShowKey] = useState(false);

  const Hexagon = ({ size = 100, children }) => {
    const points = `
      ${size * 0.5},0
      ${size},${size * 0.25}
      ${size},${size * 0.75}
      ${size * 0.5},${size}
      0,${size * 0.75}
      0,${size * 0.25}
    `;

    return (
      <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
        <Svg height={size} width={size} viewBox={`0 0 ${size} ${size}`}>
          <Polygon points={points} fill="#4CAF50" stroke="green" strokeWidth="2" />
        </Svg>
        <View style={{ position: 'absolute', alignItems: 'center', justifyContent: 'center' }}>
          {children}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={socketSizes}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Hexagon size={100}>
              <Text style={styles.metric}>{item.metric}</Text>
            </Hexagon>        
            <Text style={styles.arrow}>
              { 
                item.fit === "both" ? "⇄" :
                item.fit === "metric-only" ? "→" :
                item.fit === "imperial-only" ? "←" :
                "✖"
              }
            </Text>    
            <Hexagon size={100}>
              <Text style={styles.imperial}>{item.imperial}</Text>
            </Hexagon>
          </View>
        )}
      />

      {/* Info button */}
      <TouchableOpacity style={styles.keyButton} onPress={() => setShowKey(true)}>
        <Text style={styles.keyText}>Show Info</Text>
      </TouchableOpacity>

      {/* Key modal */}
      <Modal visible={showKey} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Info</Text>
            <Text style={styles.keyItem}>⇄ Fits Both</Text>
            <Text style={styles.keyItem}>→ Metric Only</Text>
            <Text style={styles.keyItem}>← SAE Only</Text>
            <Text style={styles.keyItem}>✖ No Match</Text>
            <Text style={styles.keyItem}>1 in = 25.4mm</Text> 
            <Text style={styles.keyItem}>1mm = 0.0394 in</Text>
            <TouchableOpacity onPress={() => setShowKey(false)} style={styles.closeButton}>
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    alignItems: 'stretch',
    backgroundColor: "#d9d9d9"
  },
  socketItem: {
    alignItems: 'center',
    marginVertical: 10,
    padding: 10,
    backgroundColor: "#d9d9d9",
    borderRadius: 5,
  },
  socketText: {
    fontSize: 16,
    marginBottom: 5,
    textAlign: 'center',
  },
  approxContainer: {
    marginTop: 20,
    padding: 10,
    backgroundColor: '#e8e8e8',
    borderRadius: 5,
},
approxText: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#555',
},
row: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  backgroundColor: '#d9d9d9',
  paddingVertical: 10,
  paddingHorizontal: 15,
  marginBottom: 8,
  borderRadius: 6,
  borderWidth: 1,
  borderColor: '#d9d9d9',
},
metric: {
  fontSize: 18,
  fontWeight: '500',
  color: '#ffffff',
},
arrow: {
  fontSize: 30,
  color: '#555',
  marginHorizontal: 10,
},
imperial: {
  fontSize: 18,
  fontWeight: '500',
  color: '#ffffff',
},
keyButton: {
  position: 'absolute',
  bottom: 20,
  alignSelf: 'center',
  backgroundColor: '#444',
  paddingVertical: 10,
  paddingHorizontal: 20,
  borderRadius: 30,
},
  keyText: {
    color: '#fff',
    fontSize: 16,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    backgroundColor: '#222',
    borderRadius: 15,
    padding: 20,
    width: '80%',
  },
  modalTitle: {
    fontSize: 20,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 15,
  },
  keyItem: {
    textAlign: 'center',
    color: '#ccc',
    fontSize: 20,
    marginVertical: 4,
  },
  closeButton: {
    marginTop: 15,
    backgroundColor: '#444',
    borderRadius: 10,
    padding: 10,
    alignSelf: 'center',
  },
  closeText: {
    color: '#fff',
  },
});

export default SocketSizeScreen;
