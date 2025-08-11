import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';

const HomeScreen = () => {
  return (
    <ScrollView style={styles.container}>
      
      <View style={styles.box1}>
        <Image 
          source={require('../assets/images/minilogo.png')} 
          style={styles.image}
          resizeMode="cover"
        />
        <Text style={styles.title1}>
          A Amazon é uma das maiores empresas de tecnologia e comércio eletrônico do mundo.
        </Text>
      </View>
      
      <View style={styles.box2}>
        <Text style={styles.title2}>
           Criada por Jeff Bezos com a proposta de oferecer praticidade e inovação ao consumidor. Ao longo dos anos, a visão de Bezos impulsionou a expansão da empresa para além do varejo online, alcançando setores como computação em nuvem, inteligência artificial, streaming e logística avançada. Hoje, a Amazon é sinônimo de eficiência e tecnologia, refletindo o espírito empreendedor de seu fundador e seu foco em reinventar a forma como as pessoas compram e consomem serviços no mundo digital.
        </Text>

        <Image
          source={require('../assets/images/sede_amazon.png')} 
          style={styles.img_sede}
          resizeMode="cover"
        />
  
        <Text style={styles.imageDescription}>Sede da Amazon em Seattle</Text>

      </View>
    </ScrollView>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  box1: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    padding: 12,
    marginHorizontal: 20,
    marginTop: 10,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  box2: {
    backgroundColor: '#ffffff',
    padding: 19,
    marginHorizontal: 20,
    marginTop: 5
  },
  image: {
    width: '20%',
    height: 85,
    margin: 20,
    marginLeft: 8,
  },
  img_sede: {
    width: '100%',
    height: 180,
    marginTop: 10,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: '#333436',
    alignSelf: 'center'
  },

  title1: {
    fontSize: 16,
    fontFamily: 'Tahoma',
    margin: 8,
    color: '#000',
    textAlign: 'justify',
    lineHeight: 23,
    flexShrink: 1, 
  },

  title2: {
    fontSize: 16,
    fontFamily: 'Tahoma',
    margin: 8,
    marginTop: -50,
    color: '#000',
    textAlign: 'justify',
    lineHeight: 25,
    flexShrink: 1,
  },

  imageDescription: {
    fontSize: 14,
    textAlign: 'center',
    color: '#555',
    marginBottom: 20,
  },
});

export default HomeScreen;
