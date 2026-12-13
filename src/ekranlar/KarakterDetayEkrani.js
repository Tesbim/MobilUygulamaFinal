import {renkler} from '../sabitler/renkler';
import {StyleSheet, View, Text} from 'react-native';

export default function KarakterDetayEkrani({route}) {
    const {id} = route.params;
    return (
        <View style={styles.ekran}>
            <Text style={styles.baslik}>Seçilen id: {id}</Text>
        </View>
    )
}


const styles = StyleSheet.create({
    ekran: {flex: 1, backgroundColor: renkler.arkaPlan, justifyContent: 'center', alignItems: 'center'},
    baslik: {color: renkler.yazi, fontSize: 24, fontWeight: 'bold', marginBottom: 16},
});