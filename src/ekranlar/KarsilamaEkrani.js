import {StyleSheet, View, Text, Image} from 'react-native';
import {renkler} from '../sabitler/renkler';
import Buton from '../bilesenler/Buton';

export default function KarsilamaEkrani({navigation}) {
    return (
        <View style={styles.ekran}>
            <View style={styles.ust}>
                <Image source={require('../../assets/logo.png')} style={styles.logo}/>
                <Text style={styles.baslik}>Kahraman Takım Kurucu</Text>
                <Text style={styles.altYazi}>Kahramanlarını seç, takımını kur</Text>
            </View>
            <Buton baslik="Takımını Kur" onPress={() => navigation.replace('Sekmeler')}/>
        </View>
    );
}

const styles = StyleSheet.create({
    ekran: {
        flex: 1,
        backgroundColor: renkler.arkaPlan,
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingTop: 132,
        paddingBottom: 65,
    },
    ust: {alignItems: 'center'},
    logo: {width: 160, height: 160},
    baslik: {color: renkler.yazi, fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginTop: 28},
    altYazi: {color: renkler.soluk, fontSize: 16, textAlign: 'center', marginTop: 12},
});
