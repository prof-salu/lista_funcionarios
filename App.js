import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import Card from './componentes/Card';

export default function App(){
  return(
    <View style={styles.container}>
      <Card imagem={'foto01'} nome={'Juca Pereira'} cargo={'Programador'}/>
      <Card imagem={'foto02'} nome={'Ana Julia'} cargo={'Programador'}/>
      <Card imagem={'foto03'} nome={'Claudia Gonçalves'} cargo={'Gerente'}/>
      <Card imagem={'foto04'} nome={'Mateus Augusto'} cargo={'DBA'}/>
      <Card imagem={'foto05'} nome={'Tomas Brito'} cargo={'Analista TI'}/>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20,
  }
});