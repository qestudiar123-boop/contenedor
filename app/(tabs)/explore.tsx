import { Image, StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Image
       source={require('../../assets/images/foto-camila.png')}
        style={styles.image}
      />
      <Text style={styles.name}>Ashly Camila Ararat Lasso</Text>
      <Text style={styles.program}>
        ADSO 30 - Analista y Desarrolladora de Software
      </Text>

      <Text style={styles.message}>
        Aprendiendo React Native paso a paso como parte de mi formación en ADSO, desarrollando habilidades en programación móvil y aplicando buenas prácticas de desarrollo 💜📱.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },

  name: {
    fontSize: 22,
    fontWeight: 'bold',
  },

  program: {
    fontSize: 16,
    color: 'purple',
    marginBottom: 10,
  },

  message: {
    fontSize: 14,
    textAlign: 'center',
  },
});
