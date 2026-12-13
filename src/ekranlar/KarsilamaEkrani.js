import {StyleSheet, View, Text, Button} from 'react-native';
import {renkler} from '../sabitler/renkler';

export default function KarsilamaEkrani({navigation}) {
    return (
        <View style={styles.ekran}>
            <Text style={styles.baslik}>Kahraman Takım Kurucu</Text>
            <Button title="Takımını Kur" onPress={() => navigation.replace('Sekmeler')}/>
        </View>
    );
}


const styles = StyleSheet.create({
    ekran: {flex: 1, backgroundColor: renkler.arkaPlan, justifyContent: 'center', alignItems: 'center'},
    baslik: {color: renkler.yazi, fontSize: 24, fontWeight: 'bold', marginBottom: 16},
});