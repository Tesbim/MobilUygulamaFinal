import {StyleSheet, View, Text, Button} from 'react-native';
import {renkler} from '../sabitler/renkler';


export default function KarakterListesiEkrani({navigation}) {
    return (
        <View style={styles.ekran}>
            <Text style={styles.baslik}> Karakterler</Text>
            <Button title="Detaya Git" onPress={() => navigation.navigate('KarakterDetay', {id: 1})}/>
        </View>
    );
}

const styles = StyleSheet.create({
    ekran: {flex: 1, backgroundColor: renkler.arkaPlan, justifyContent: 'center', alignItems: 'center'},
    baslik: {color: renkler.yazi, fontSize: 24, fontWeight: 'bold', marginBottom: 16},
});