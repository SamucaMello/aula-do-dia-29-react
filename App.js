import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';


export default function App() {
  const [lista, setLista] = useState([]);

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    const resultado = await fetch('https://fakestoreapi.com/products/')
    const data = await resultado.json()
    setLista(data)
  }

  return (
    <ScrollView>
      <View style={styles.container}>
        {lista.map((prod) => 
          <View style={styles.item}>
            <Image style={styles.image} source = { {uri: prod.image}  }></Image>
            <Text key={prod.id} style={styles.titulo}>{prod.title}</Text>
          </View>
        )}
        <StatusBar style="auto" />
      </View>
    </ScrollView>

  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'flex-start',
    justifyContent: 'center',
  },

  item: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10
  },

  titulo:{
    fontSize:15,
    flex:3 , 
    fontWeight: 'bold',
  },

  image:{
    width: 50,
    height:50,
    borderRadius:30,
    borderColor: "black",
    borderStyle: 'solid',
    borderWidth: 1.5,
    marginRight: 10        
  },


});
