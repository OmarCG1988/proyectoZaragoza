import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router'; 

export default function MainScreen() {
  const router = useRouter(); 

  return (
    <SafeAreaView style={styles.container}>
      
      <View style={styles.headerContainer}>
        <Text style={styles.titleSmall}>proyecto</Text>
        <Text style={styles.titleLarge}>Zaragoza</Text>
        <Text style={styles.subtitle}>Elaborado por Omar Camacho</Text>
      </View>

      <View style={styles.buttonContainer}>
        {/* Evento onPress para ir a la pantalla de la calculadora*/}
        <TouchableOpacity 
          style={styles.button} 
          activeOpacity={0.8}
          onPress={() => router.push('/calculadora')} 
        >
          <Text style={styles.buttonText}>Ingresar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footerContainer}>
        <Text style={styles.footerText}>OCAMACHOGUER@GMAIL.COM</Text>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: '#FFFFFF', 
    flexDirection: 'column', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingVertical: 60, 
  },
  headerContainer: {
    alignItems: 'center', 
    marginTop: 50,
  },
  titleSmall: {
    fontSize: 24,
    color: '#000000',
    fontWeight: 'bold',
  },
  titleLarge: {
    fontSize: 50,
    color: '#1A11A6', 
    fontWeight: 'bold',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 18,
    color: '#000000',
  },
  buttonContainer: {
    justifyContent: 'center', 
    alignItems: 'center', 
    width: '100%',
  },
  button: {
    backgroundColor: '#FF7800', 
    paddingVertical: 15,
    paddingHorizontal: 80, 
    borderRadius: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  footerContainer: {
    marginBottom: 20,
  },
  footerText: {
    fontSize: 14,
    color: '#000000',
    letterSpacing: 2, 
  }
});