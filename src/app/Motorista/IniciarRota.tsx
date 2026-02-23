import React, { useRef, useEffect } from 'react';
import { View, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function IniciarRota() {
  const router = useRouter();
  const mapRef = useRef<MapView>(null);

  const stops = [
    { index: '🏠', name: 'Sítio Pau Santo', time: '06:20', type: 'Origem', lat: -8.3349576, lng: -35.9150431 },
    { index: '1', name: 'Fazenda Mirim', time: '06:40', type: 'Parada', lat: -7.9951447, lng: -36.5034042 },
    { index: '🎯', name: 'Sítio Vasco', time: '06:50', type: 'Destino', lat: -8.5380059, lng: -36.5471350 },
    // ...adicione os demais stops se quiser
  ];

  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.fitToCoordinates(
        stops.map((s) => ({ latitude: s.lat, longitude: s.lng })),
        { edgePadding: { top: 80, right: 40, bottom: 80, left: 40 }, animated: true }
      );
    }
  }, []);

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        initialRegion={{
          latitude: -8.2833,
          longitude: -36.0036,
          latitudeDelta: 0.5,
          longitudeDelta: 0.5,
        }}
      >
        {stops.map((stop, idx) => (
          <Marker
            key={idx}
            coordinate={{ latitude: stop.lat, longitude: stop.lng }}
            title={stop.name}
            description={`🕒 ${stop.time}`}
            pinColor={stop.type === 'Origem' ? 'green' : stop.type === 'Destino' ? 'red' : 'orange'}
          />
        ))}
        <Polyline
          coordinates={stops.map((s) => ({ latitude: s.lat, longitude: s.lng }))}
          strokeColor="#FFD700"
          strokeWidth={4}
        />
      </MapView>

      {/* Botão de voltar */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.push('/Motorista/telaMotorista')}
      >
        <Ionicons name="arrow-back" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { width, height },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 10,
    borderRadius: 28,
  },
});
