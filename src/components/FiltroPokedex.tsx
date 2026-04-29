import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { RarezaPokemon } from '../types/poke';
import { Tipo } from '../utils/tipos';

type FiltroPokedexProps = {
    nameQuery: string;
    selectedTypes: Tipo[];
    selectedRareza: RarezaPokemon | null;
    onChangeNameQuery: (value: string) => void;
    onChangeTypes: (types: Tipo[]) => void;
    onChangeRareza: (rareza: RarezaPokemon | null) => void;
};

const RAREZAS: RarezaPokemon[] = ['Común', 'Poco común', 'Raro', 'Legendario', 'Mítico'];
const TIPOS: Tipo[] = [
    Tipo.Normal,
    Tipo.Fuego,
    Tipo.Agua,
    Tipo.Eléctrico,
    Tipo.Planta,
    Tipo.Hielo,
    Tipo.Lucha,
    Tipo.Veneno,
    Tipo.Tierra,
    Tipo.Volador,
    Tipo.Psiquico,
    Tipo.Bicho,
    Tipo.Roca,
    Tipo.Fantasma,
    Tipo.Dragon,
    Tipo.Siniestro,
    Tipo.Acero,
    Tipo.Hada,
];

export default function FiltroPokedex({
    nameQuery,
    selectedTypes,
    selectedRareza,
    onChangeNameQuery,
    onChangeTypes,
    onChangeRareza,
}: FiltroPokedexProps) {
    const [showTypes, setShowTypes] = useState(false);
    const [showRareza, setShowRareza] = useState(false);
    const typeLabel = useMemo(() => {
        if (selectedTypes.length === 0) {
            return 'Todos los tipos';
        }

        if (selectedTypes.length === 1) {
            return selectedTypes[0];
        }

        return `${selectedTypes.length} tipos seleccionados`;
    }, [selectedTypes]);

    const toggleType = (type: Tipo) => {
        const exists = selectedTypes.includes(type);
        if (exists) {
            onChangeTypes(selectedTypes.filter((item) => item !== type));
            return;
        }

        onChangeTypes([...selectedTypes, type]);
    };

    return (
        <View style={styles.container}>
            <TextInput
                value={nameQuery}
                onChangeText={onChangeNameQuery}
                placeholder="Buscar por nombre..."
                style={styles.input}
                placeholderTextColor="#7b8191"
                autoCapitalize="none"
                autoCorrect={false}
            />

            <View style={styles.filtersRow}>
                <Pressable style={styles.selectorButton} onPress={() => setShowTypes((prev) => !prev)}>
                    <Text style={styles.selectorLabel}>Tipos: {typeLabel}</Text>
                </Pressable>
                <Pressable style={styles.selectorButton} onPress={() => setShowRareza((prev) => !prev)}>
                    <Text style={styles.selectorLabel}>Rareza: {selectedRareza ?? 'Todas'}</Text>
                </Pressable>
            </View>

            {showTypes ? (
                <View style={styles.optionsWrap}>
                    {TIPOS.map((type) => {
                        const isSelected = selectedTypes.includes(type);
                        return (
                            <Pressable
                                key={type}
                                onPress={() => toggleType(type)}
                                style={[styles.optionChip, isSelected && styles.optionChipSelected]}
                            >
                                <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>{type}</Text>
                            </Pressable>
                        );
                    })}
                </View>
            ) : null}

            {showRareza ? (
                <View style={styles.optionsWrap}>
                    <Pressable
                        onPress={() => onChangeRareza(null)}
                        style={[styles.optionChip, selectedRareza === null && styles.optionChipSelected]}
                    >
                        <Text style={[styles.optionText, selectedRareza === null && styles.optionTextSelected]}>Todas</Text>
                    </Pressable>
                    {RAREZAS.map((rareza) => {
                        const isSelected = selectedRareza === rareza;
                        return (
                            <Pressable
                                key={rareza}
                                onPress={() => onChangeRareza(rareza)}
                                style={[styles.optionChip, isSelected && styles.optionChipSelected]}
                            >
                                <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>{rareza}</Text>
                            </Pressable>
                        );
                    })}
                </View>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingHorizontal: 14,
        marginTop: 12,
        marginBottom: 4,
    },
    input: {
        width: '100%',
        borderWidth: 2,
        borderColor: '#2a75bb',
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 10,
        backgroundColor: '#f6fbff',
        color: '#1f2f4a',
    },
    filtersRow: {
        marginTop: 10,
        flexDirection: 'row',
        gap: 8,
    },
    selectorButton: {
        flex: 1,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#ffcb05',
        backgroundColor: '#fff5cc',
        paddingVertical: 10,
        paddingHorizontal: 10,
    },
    selectorLabel: {
        color: '#2a3f5f',
        fontWeight: '700',
        fontSize: 12,
    },
    optionsWrap: {
        marginTop: 8,
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    optionChip: {
        borderRadius: 999,
        borderWidth: 1,
        borderColor: '#b8c8dd',
        backgroundColor: '#f4f8ff',
        paddingHorizontal: 10,
        paddingVertical: 6,
    },
    optionChipSelected: {
        borderColor: '#2a75bb',
        backgroundColor: '#2a75bb',
    },
    optionText: {
        color: '#324a67',
        fontWeight: '600',
        fontSize: 12,
    },
    optionTextSelected: {
        color: '#fff',
    },
    buttonText: {
        color: '#5a4a68',
        fontWeight: '600',
        fontSize: 13,
    },
    buttonTextSelected: {
        color: '#fff',
    },
    button: {
        flex: 1,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#c8b8d7',
        backgroundColor: '#f3edf8',
        paddingVertical: 8,
        justifyContent: 'center',
    },
});
