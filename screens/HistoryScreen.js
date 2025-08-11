import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';

const AboutScreen = () => {
  return (
    <ScrollView style={styles.container}>
      
      <View style={styles.content}>
        <Text style={styles.title}>HISTÓRIA DA AMAZON</Text>
        
        <Image 
          source={require('../assets/images/escritorio.jpg')} 
          style={styles.image1}
          resizeMode="cover"
        />
    
        <Text style={styles.imageDescription}>Escritório da Amazon em Seattle, onde tudo começou.</Text>
        
        <Text style={styles.text}>
          A Amazon foi fundada em julho de 1994 por Jeff Bezos, em Seattle, nos Estados Unidos. Inicialmente, a empresa começou como uma livraria online, operando a partir da garagem de Bezos. A ideia surgiu quando ele percebeu o rápido crescimento da internet e viu uma oportunidade de criar um comércio eletrônico inovador. O site entrou no ar em 1995 e rapidamente conquistou clientes pela sua praticidade e variedade. Com o tempo, a Amazon expandiu seu catálogo para incluir diversos produtos, tornando-se uma das maiores empresas de tecnologia e varejo do mundo.
        </Text>
        
        <Text style={styles.subtitle}>
            História de Bezos
        </Text>
        <Text style={styles.text}>
            Jeff Bezos, nascido em 1964 no Novo México, sempre demonstrou interesse por ciência e tecnologia, o que o levou a se formar em Engenharia Elétrica e Ciência da Computação pela Universidade de Princeton.
        </Text>

        <Image
          source={require('../assets/images/univer.jpg')} 
          style={styles.image1}
          resizeMode="cover"
        />
    
        <Text style={styles.imageDescription}>
            Universidade de Princerton
        </Text>
         <Text style={styles.text}> 
            Após trabalhar em empresas do setor financeiro, identificou o potencial da internet nos anos 1990 e decidiu empreender, apostando em inovação e foco no consumidor. Sua trajetória é marcada pela capacidade de transformar ideias ousadas em realidade, expandindo sua atuação para áreas como a exploração espacial com a criação da Blue Origin, em 2000. Visionário e determinado, Bezos se consolidou como uma das figuras mais influentes da era digital, sendo reconhecido por seu impacto na forma como a sociedade consome, se comunica e se relaciona com a tecnologia.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
    fontFamily: 'candara',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#333',
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: '#000',
    marginBottom: 15,
    margin: 8,
    textAlign: 'justify',
  },
  image1: {
    width: '100%',
    height: 200,
    borderWidth: 2,
    borderColor: 'black',
    borderRadius: 8,
    marginBottom: 10,
  },
  imageDescription: {
    fontSize: 14,
    textAlign: 'center',
    color: '#555',
    marginBottom: 20,
  },
});

export default AboutScreen;