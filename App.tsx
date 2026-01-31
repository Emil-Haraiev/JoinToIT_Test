import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { MainScreen } from './src/screens/MainScreen';

export default function App() {
    return (
        <ScrollView contentContainerStyle={styles.container}>
            <MainScreen />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        paddingVertical: 32,
        paddingHorizontal: 16,
        backgroundColor: '#0b1020',
        rowGap: 24,
    },
});