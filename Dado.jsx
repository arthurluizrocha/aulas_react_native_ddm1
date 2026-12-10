import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [num, setNum] = useState("Aperte o botão para rodar o dado");
  function gerarNum(){
    setNum("O valor do dado é: "+Number(Math.floor(Math.random() * (20 + 1)) + 1));
  }
  return (
    <View style={styles.container}>
      <Text style={styles.resp}>{num}</Text>
      <Pressable style={styles.botao} onPress={gerarNum}><Text style={styles.txt_btn}>Rodar dado!</Text></Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 15
  },
  botao:{
    backgroundColor:"blue",
    width: 120,
    height: 30,
    borderRadius: 10,
    justifyContent: 'center'
  },
  resp:{
    fontSize:20
  },
  txt_btn:{
    textAlign:"center",
    color:"#fff",

  }
});

