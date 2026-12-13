import {StyleSheet, View, Text} from 'react-native';
import {renkler} from '../sabitler/renkler';


export default function TakimimEkrani() {
    return (
        <View style={styles.ekran}>
            <Text style={styles.baslik}> Takımım </Text>
        </View>
    )
}


const styles = StyleSheet.create({
    ekran: {flex: 1, backgroundColor: renkler.arkaPlan, justifyContent: 'center', alignItems: 'center'},
    baslik: {color: renkler.yazi, fontSize: 24, fontWeight: 'bold', marginBottom: 16},
});