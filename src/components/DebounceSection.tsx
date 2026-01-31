import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useDebounce } from '../hooks/useDebounce';

export function DebounceSection() {
    const [count, setCount] = useState<number>(0);

    const increment = useCallback(() => {
        setCount(prev => prev + 1);
    }, []);

    const debouncedIncrement = useDebounce(increment, 2000);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Debounced Counter</Text>

            <Text style={styles.counter}>{count}</Text>

            <TouchableOpacity style={styles.button} activeOpacity={0.5} onPress={debouncedIncrement}>
                <Text style={styles.buttonText}>Increment</Text>
            </TouchableOpacity>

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
    counter: {
        fontSize: 32,
        fontWeight: '700',
        marginBottom: 12,
        color: '#f9fafb',
    },
    button: {
        backgroundColor: '#2563eb',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#f9fafb',
    }
});
