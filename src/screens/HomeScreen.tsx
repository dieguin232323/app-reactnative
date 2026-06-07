import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image 
          source={require('../../assets/LogoFEF.png')} 
          style={styles.smallLogo} 
          resizeMode="contain"
        />
        <Text style={styles.title}>La Tri</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Información General</Text>
        <Text style={styles.text}>⚽ <Text style={styles.bold}>Asociación:</Text> Federación Ecuatoriana de Fútbol (FEF)</Text>
        <Text style={styles.text}>🌎 <Text style={styles.bold}>Confederación:</Text> CONMEBOL</Text>
        <Text style={styles.text}>🏟️ <Text style={styles.bold}>Estadio Principal:</Text> Estadio Olímpico Atahualpa / Rodrigo Paz Delgado</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Participaciones Mundiales</Text>
        <Text style={styles.text}>Ecuador ha participado en 4 Copas del Mundo de la FIFA:</Text>
        <View style={styles.list}>
          <Text style={styles.listItem}>• Corea-Japón 2002</Text>
          <Text style={styles.listItem}>• Alemania 2006 (Octavos de final)</Text>
          <Text style={styles.listItem}>• Brasil 2014</Text>
          <Text style={styles.listItem}>• Qatar 2022</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#FFDD00', // Amarillo Ecuador
    padding: 30,
    alignItems: 'center',
    borderBottomWidth: 4,
    borderBottomColor: '#00205B',
  },
  smallLogo: {
    width: 80,
    height: 80,
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#00205B',
  },
  card: {
    backgroundColor: 'white',
    margin: 15,
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, // Sombra para Android
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ED1C24', // Rojo Ecuador
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    marginBottom: 8,
    color: '#333',
    lineHeight: 24,
  },
  bold: {
    fontWeight: 'bold',
  },
  list: {
    marginTop: 10,
    paddingLeft: 10,
  },
  listItem: {
    fontSize: 16,
    marginBottom: 5,
    color: '#444',
  }
});