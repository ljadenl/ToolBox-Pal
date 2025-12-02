// CalculatorScreen.js
import React, { useState } from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { formulas } from './formulas';


const categories = formulas.reduce((acc, item) => {
  if (!acc[item.category]) acc[item.category] = [];
  acc[item.category].push(item);
  return acc;
}, {});




export default function FormulaCalculator() {

  const [openCategory, setOpenCategory] = useState(null);

  const toggleCategory = (cat) => {
    setOpenCategory(openCategory === cat ? null : cat);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
      keyboardVerticalOffset={10}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        
        {Object.keys(categories).map((category) => (
          <View key={category} style={styles.categoryContainer}>
            
            {/* Category Header */}
            <TouchableOpacity
              onPress={() => toggleCategory(category)}
              style={styles.categoryHeader}
            >
              <Text style={styles.categoryTitle}>{category}</Text>
              <Text style={styles.categoryArrow}>
                {openCategory === category ? "▲" : "▼"}
              </Text>
            </TouchableOpacity>
  
            {/* Only show formulas when open */}
            {openCategory === category && (
              <View style={styles.formulaList}>
                {categories[category].map((item) => (
                  <FormulaCard key={item.id} formula={item} />
                ))}
              </View>
            )}
          </View>
        ))}
  
      </ScrollView>
    </KeyboardAvoidingView>
  );
}  

function FormulaCard({ formula }) {
  const [inputs, setInputs] = useState({});
  const [reversed, setReversed] = useState(false);

  const currentFields = reversed ? formula.fields2 || formula.fields : formula.fields;
  const currentPlaceholders = formula.placeholders
  ? (reversed ? formula.placeholders.p2 : formula.placeholders.p1)
  : {};


  const allFieldsFilled = currentFields.every((field) => typeof inputs[field] === 'number' && !isNaN(inputs[field]));

  let result = null;
  if(allFieldsFilled) {
    try {
      result = reversed
      ? formula.calculateReversed?.(inputs) ?? formula.calculate(inputs)
      : formula.calculate(inputs);
      //result = formula.calculate(inputs);
    }catch (error){
      result = "Error";
    }
  }

  const Toggle = () => {
    setReversed(!reversed);
    setInputs({});
  };


  return (
    <View style={styles.card}>
      <Text style={styles.title}>{reversed ? formula.title2 : formula.title}</Text>
      <Text style={styles.formula}>{reversed ? formula.form2 : formula.formula}</Text>
      {currentFields.map((field) => (
        <TextInput
          key={field}
          placeholder={currentPlaceholders[field] || field}
          placeholderTextColor={"#000"}
          keyboardType="numeric"
          returnKeyType="done"
          onSubmitEditing={() => Keyboard.dismiss()}
          style={styles.input}
          value={inputs[field]?.toString() || ''}
          onChangeText={(value) => {
            const num = parseFloat(value);
            setInputs((prev) => ({ ...prev, [field]: isNaN(num) ? undefined : num }));
          }}
        />
      ))}

      {formula.isConvertible && (
        <TouchableOpacity onPress={Toggle} style={{ marginVertical: 6 }}>
          <Text style={{ color: "#007aff" }}> {formula.convertbtn} </Text>
        </TouchableOpacity>
      )}

      {result !== null && (
        <Text style={styles.result}>
          Result: {typeof result === 'number' ? result.toFixed(3) : result}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#d9d9d9",

  },
  scrollContainer: {
    backgroundColor: "#d9d9d9",
    paddingTop: 75,
    padding: 10,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginVertical: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  formula: {
    fontSize: 14,
    color: '#555',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 8,
    marginBottom: 8,
    width: '60%',
  },
  buttonContainer: {
    marginTop: 8,
    marginBottom: 4,
    alignSelf: 'flex-start',
  },
  result: {
    fontSize: 16,
    marginTop: 8,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  errorText: {
    textAlign: 'center',
    marginTop: 20,
    color: 'red',
  },
  categoryContainer: {
    marginBottom: 20,
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 20,
  },
  
  categoryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },
  
  categoryTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  
  categoryArrow: {
    fontSize: 20,
    fontWeight: "600",
  },
  
  formulaList: {
    marginTop: 10,
  },
  
});

