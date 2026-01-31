import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { usePressAndHold } from '../hooks/usePressAndHold';

export function PressAndHoldSection() {
    const { onPressIn, onPressOut, isHeld } = usePressAndHold(
        () => { },
        1000
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Press and Hold</Text>
            <Pressable
                onPressIn={onPressIn}
                onPressOut={onPressOut}
                style={[
                    styles.button,
                    isHeld && styles.heldButton,
                ]}
            >
                <Text style={styles.buttonText}>
                    Press and hold
                </Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        borderRadius: 16,
        backgroundColor: '#171f3cff',
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: '#e5e7eb',
        marginBottom: 12,
    },
    button: {
        height: 80,
        borderRadius: 12,
        backgroundColor: '',
        alignItems: 'center',
        justifyContent: 'center',
    },
    heldButton: {
        backgroundColor: '#2f80ed',
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000',
    },
});
