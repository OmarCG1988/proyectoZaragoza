import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';

export default function CalculadoraScreen() {
  // --- ESTADOS DE LA CALCULADORA ---
  const [displayValue, setDisplayValue] = useState('0'); // Lo que se ve en pantalla
  const [operator, setOperator] = useState(null); // La operación (+, -, X, /)
  const [previousValue, setPreviousValue] = useState(null); // El primer número ingresado
  const [waitingForNewValue, setWaitingForNewValue] = useState(false); // Para saber si borrar la pantalla al teclear el segundo número

  // --- FUNCIONES MATEMÁTICAS ---

  // Función para cuando se presiona un número
  const handleNumber = (num: string) => {
    if (waitingForNewValue) {
      setDisplayValue(num);
      setWaitingForNewValue(false);
    } else {
      setDisplayValue(displayValue === '0' ? num : displayValue + num);
    }
  };

  // Función para cuando se presiona un punto decimal
  const handleDecimal = () => {
    if (waitingForNewValue) {
      setDisplayValue('0.');
      setWaitingForNewValue(false);
    } else if (displayValue.indexOf('.') === -1) {
      setDisplayValue(displayValue + '.');
    }
  };

  // Función para borrar (C)
  const handleClear = () => {
    setDisplayValue('0');
    setOperator(null);
    setPreviousValue(null);
    setWaitingForNewValue(false);
  };

  // Función para cuando se presiona una operación (+, -, X, /)
  const handleOperator = (nextOperator: any) => {
    const inputValue = parseFloat(displayValue);

    if (previousValue == null) {
      setPreviousValue(inputValue);
    } else if (operator) {
      const currentValue = previousValue || 0;
      const newValue = performCalculation(operator, currentValue, inputValue);
      setPreviousValue(newValue);
      setDisplayValue(String(newValue));
    }

    setWaitingForNewValue(true);
    setOperator(nextOperator);
  };

  // Función que hace el cálculo al presionar igual (=)
  const calculate = () => {
    if (!operator || previousValue == null) return;

    const inputValue = parseFloat(displayValue);
    const newValue = performCalculation(operator, previousValue, inputValue);

    setDisplayValue(String(newValue));
    setPreviousValue(null);
    setOperator(null);
    setWaitingForNewValue(true);
  };

  // Lógica interna de las operaciones
  const performCalculation = (op: string, a: number, b: number) => {
    if (op === '+') return a + b;
    if (op === '-') return a - b;
    if (op === 'X') return a * b;
    if (op === '/') return a / b;
    return b;
  };

  // --- INTERFAZ GRÁFICA ---
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Calculadora</Text>

      <View style={styles.displayContainer}>
        {/* Aquí conectamos la pantalla con el estado displayValue */}
        <Text style={styles.displayText}>{displayValue}</Text> 
      </View>

      <View style={styles.keyboardContainer}>
        
        <View style={styles.row}>
          <TouchableOpacity style={styles.buttonBlue} onPress={() => handleNumber('1')}><Text style={styles.buttonText}>1</Text></TouchableOpacity>
          <TouchableOpacity style={styles.buttonBlue} onPress={() => handleNumber('2')}><Text style={styles.buttonText}>2</Text></TouchableOpacity>
          <TouchableOpacity style={styles.buttonBlue} onPress={() => handleNumber('3')}><Text style={styles.buttonText}>3</Text></TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity style={styles.buttonBlue} onPress={() => handleNumber('4')}><Text style={styles.buttonText}>4</Text></TouchableOpacity>
          <TouchableOpacity style={styles.buttonBlue} onPress={() => handleNumber('5')}><Text style={styles.buttonText}>5</Text></TouchableOpacity>
          <TouchableOpacity style={styles.buttonBlue} onPress={() => handleNumber('6')}><Text style={styles.buttonText}>6</Text></TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity style={styles.buttonBlue} onPress={() => handleNumber('7')}><Text style={styles.buttonText}>7</Text></TouchableOpacity>
          <TouchableOpacity style={styles.buttonBlue} onPress={() => handleNumber('8')}><Text style={styles.buttonText}>8</Text></TouchableOpacity>
          <TouchableOpacity style={styles.buttonBlue} onPress={() => handleNumber('9')}><Text style={styles.buttonText}>9</Text></TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity style={styles.buttonBlue} onPress={handleClear}><Text style={styles.buttonText}>C</Text></TouchableOpacity>
          <TouchableOpacity style={styles.buttonBlue} onPress={() => handleNumber('0')}><Text style={styles.buttonText}>0</Text></TouchableOpacity>
          <TouchableOpacity style={styles.buttonBlue} onPress={handleDecimal}><Text style={styles.buttonText}>.</Text></TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity style={styles.buttonBlue} onPress={() => handleOperator('+')}><Text style={styles.buttonText}>+</Text></TouchableOpacity>
          <TouchableOpacity style={styles.buttonBlue} onPress={() => handleOperator('-')}><Text style={styles.buttonText}>-</Text></TouchableOpacity>
          <TouchableOpacity style={styles.buttonBlue} onPress={() => handleOperator('X')}><Text style={styles.buttonText}>X</Text></TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity style={styles.buttonBlue} onPress={() => handleOperator('/')}><Text style={styles.buttonText}>/</Text></TouchableOpacity>
          <TouchableOpacity style={[styles.buttonOrange, styles.buttonDouble]} onPress={calculate}>
            <Text style={styles.buttonText}>=</Text>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: '#FFFFFF',
    justifyContent: 'center', 
    paddingHorizontal: 30, 
  },
  headerTitle: {
    fontSize: 32, 
    fontWeight: 'bold',
    textAlign: 'center', 
    marginBottom: 20,
    color: '#000000',
  },
  displayContainer: {
    width: '100%',
    height: 80,
    borderWidth: 1,
    borderColor: '#000000',
    justifyContent: 'flex-end', 
    alignItems: 'flex-end', 
    padding: 10,
    marginBottom: 30, 
  },
  displayText: {
    fontSize: 36,
    color: '#000000',
  },
  keyboardContainer: {
    width: '100%',
  },
  row: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: 10,
  },
  buttonBlue: {
    backgroundColor: '#1A11A6',
    width: '30%', 
    height: 70, 
    justifyContent: 'center', 
    alignItems: 'center', 
  },
  buttonOrange: {
    backgroundColor: '#FF7800',
    justifyContent: 'center',
    alignItems: 'center',
    height: 70, 
  },
  buttonDouble: {
    width: '65%', 
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 26, 
    fontWeight: 'bold',
  }
});