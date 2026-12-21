
import { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ClockScreen() {
    const [date, setDate] = useState(new Date());

    useEffect(() => {
        const interval = setInterval(() => {
            setDate(new Date());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <View style={styles.container}>
            <Text style={styles.time}>
                {date.toLocaleTimeString('ru-RU')}
            </Text>

            <Text style={styles.date}>
                {date.toLocaleDateString('ru-RU', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                })}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#25292e',
        justifyContent: 'center',
        alignItems: 'center',
    },
    time: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#ffd33d',
    },
    date: {
        fontSize: 24,
        color: 'white',
        marginTop: 15,
    },
});
