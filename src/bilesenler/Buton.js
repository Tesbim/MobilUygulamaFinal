import {Pressable, Text, StyleSheet} from 'react-native';
import {renkler} from '../sabitler/renkler';

// pasif: buton basılamaz ve soluk görünür. renk: verilmezse altın vurgu rengi kullanılır.
export default function Buton({baslik, onPress, pasif, renk = renkler.vurgu}) {
    return (
        <Pressable
            onPress={onPress}
            disabled={pasif}
            accessibilityRole="button"
            style={({pressed}) => [
                styles.buton,
                {backgroundColor: renk},
                pressed && styles.basili,
                pasif && styles.pasif,
            ]}
        >
            <Text style={styles.yazi}>{baslik}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    buton: {height: 52, borderRadius: 12, justifyContent: 'center', alignItems: 'center'},
    basili: {opacity: 0.7},
    pasif: {opacity: 0.35},
    yazi: {color: renkler.arkaPlan, fontSize: 18, fontWeight: 'bold'},
});
