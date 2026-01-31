import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useCountdown } from '../hooks/useCountdown';

export function CountdownSection() {
    const {
        timeLeft,
        isRunning,
        start,
        pause,
        reset,
    } = useCountdown(60);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Countdown</Text>

            <Text style={styles.timer}>{timeLeft}s</Text>

            <View>
                <Pressable
                    style={styles.button}
                    onPress={isRunning ? pause : start}
                >
                    <Text style={styles.buttonText}>
                        {isRunning ? 'Pause' : 'Start'}
                    </Text>
                </Pressable>

                <Pressable
                    style={styles.button}
                    onPress={reset}
                >
                    <Text style={styles.buttonText}>Reset</Text>
                </Pressable>
            </View>
        </View >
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
    timer: {
        fontSize: 32,
        fontWeight: '700',
        color: '#f9fafb',
        marginBottom: 12,
    },
    button: {
        height: 44,
        borderRadius: 12,
        marginBottom: 10,
        backgroundColor: "#195beaff",
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#f9fafb',
    },
});
