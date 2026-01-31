import { View, StyleSheet } from 'react-native';
import { CountdownSection } from '../components/CountdownSection';
import { DebounceSection } from '../components/DebounceSection';
import { PressAndHoldSection } from '../components/PressAndHoldSection';

export function MainScreen() {
    return (
        <View style={styles.container}>
            <CountdownSection />
            <DebounceSection />
            <PressAndHoldSection />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        rowGap: 30,
    },

});
