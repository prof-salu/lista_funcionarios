import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';

export default function Card({imagem, nome, cargo}){
    return(
        <TouchableOpacity style={styles.card}>
            <View style={styles.fotoContainer}>
                <Text style={styles.foto}>{imagem}</Text>
            </View>
    
            <View style={styles.textoContainer}>
                <Text style={styles.texto}>Nome: {nome}</Text>
                <Text style={styles.texto}>Cargo: {cargo}</Text>
            </View>        
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
      width: '90%', height: 80, backgroundColor: '#ccc',
      borderWidth: 1, borderRadius: 5, flexDirection: 'row', marginBottom: 20
    }, foto: {
      borderRadius: 30, borderWidth: 2, width: 50, height: 50, 
      textAlign: 'center',  lineHeight: 45
    }, texto: {
      fontSize: 16, color: '#666', 
    }, fotoContainer: {
      width: 80, alignItems: 'center', justifyContent: 'center'
    }, textoContainer: {
      justifyContent: 'center', paddingLeft: 20,
    }
  });