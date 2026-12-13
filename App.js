import {StatusBar} from 'expo-status-bar';
import AnaGezinme from './src/gezinme/AnaGezinme';

export default function App() {
    return (
        <>
            <AnaGezinme/>
            <StatusBar style="light"/>
        </>
    );
}