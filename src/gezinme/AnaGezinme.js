import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Ionicons} from '@expo/vector-icons';
import {renkler} from '../sabitler/renkler';
import KarsilamaEkrani from '../ekranlar/KarsilamaEkrani';
import KarakterListesiEkrani from '../ekranlar/KarakterListesiEkrani';
import KarakterDetayEkrani from '../ekranlar/KarakterDetayEkrani';
import TakimimEkrani from '../ekranlar/TakimimEkrani';


const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const baslikStili = {
    headerStyle: {backgroundColor: renkler.arkaPlan},
    headerTintColor: renkler.yazi,
};

function Sekmeler() {
    return (
        <Tab.Navigator screenOptions={{
            ...baslikStili,
            tabBarStyle: {backgroundColor: renkler.kart},
            tabBarActiveTintColor: renkler.vurgu,
            tabBarInactiveTintColor: renkler.soluk,
        }}>
            <Tab.Screen
                name="Karakterler"
                component={KarakterListesiEkrani}
                options={{tabBarIcon: ({color, size}) => <Ionicons name="people" size={size} color={color}/>}}/>
            <Tab.Screen
                name="Takimim"
                component={TakimimEkrani}
                options={{
                    title: 'Takımım',
                    tabBarIcon: ({color, size}) => <Ionicons name="shield" size={size} color={color}/>,
                }}
            />
        </Tab.Navigator>
    );
}


export default function AnaGezinme() {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={baslikStili}>
                <Stack.Screen name="Karsilama" component={KarsilamaEkrani} options={{headerShown: false}}/>
                <Stack.Screen name="Sekmeler" component={Sekmeler} options={{headerShown: false}}/>
                <Stack.Screen name="KarakterDetay" component={KarakterDetayEkrani} options={{title: 'Karakter Detay'}}/>
            </Stack.Navigator>
        </NavigationContainer>
    );
}



