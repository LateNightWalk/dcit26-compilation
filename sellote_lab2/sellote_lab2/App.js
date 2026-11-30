import { StyleSheet, Text, View } from 'react-native';
import { Card } from 'react-native-paper';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Student Profile</Text>
      
      <Card style={styles.card}>
        <View style={styles.cardContent}>
          <Text style={styles.h3}>Name:</Text>
          <Text style={styles.paragraph}>Adrian Nicolei Sellote</Text>

          <Text style={styles.h3}>Age:</Text>
          <Text style={styles.paragraph}>20</Text>

          <Text style={styles.h3}>Course/Year/Section:</Text>
          <Text style={styles.paragraph}>BS Computer Science, 3rd Year, Section 4</Text>

          <Text style={styles.h3}>About Me:</Text>
          <Text style={styles.paragraph}>I is me, ya ya ya</Text>

          <Text style={styles.h3}>Achievements:</Text>
          <Text style={styles.paragraph}>Pogi</Text>

          <Text style={styles.h3}>Skills:</Text>
          <View style={styles.list}>
            <Text style={styles.listItem}>• Java</Text>
            <Text style={styles.listItem}>• Javascript</Text>
            <Text style={styles.listItem}>• React</Text>
            <Text style={styles.listItem}>• .NET</Text>
            <Text style={styles.listItem}>• Python</Text>
            <Text style={styles.listItem}>• Godot</Text>
          </View>
        </View>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'purple',
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  header: {
    color: 'white',
    marginBottom: 24,
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  card: {
    padding: 20,
  },
  cardContent: {
    gap: 4,
  },
  h3: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
    marginTop: 10,
  },
  paragraph: {
    fontSize: 16,
    color: '#444',
    lineHeight: 24,
  },
  list: {
    marginTop: 4,
    paddingLeft: 8,
  },
  listItem: {
    fontSize: 16,
    color: '#444',
    lineHeight: 24,
  },
});