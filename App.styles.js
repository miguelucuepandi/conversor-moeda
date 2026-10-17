import { colors } from './src/styles/colors';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background
    },
    scrollView: {
        flexgrow: 1,
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 80,
        paddingBottom: 24
    },
    header: {
        marbottom: 32
    },
    title: {
        fontSize: 32,
        fontWeight: 'Bold',
        color: colors.text,
        marginBottom: 8
    },
    subtitle: {
        color: colors.textSecondary,
        fontSize: 16
    },
    Card: {
        backgroundColor: colors.cardBackground,
        borderRadius: 16,
        padding: 24,
        marginTop: 24
    },
    label: {
        color: colors.textSecondary,
        fontSize: 14,
        marginBottom: 8,
    },
    currencyGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginHorizontal: -4,
        marginBottom: 12,
        justifyContent: 'center',
        alignItems: 'center'
    },
    swapButton: {
        backgroundColor: colors.inputBackground,
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 12,
        marginBottom: 24,
    },
    swapButtonText: {
        color: '#fff',
        textAlign: 'center',
        fontSize: 18,
        fontWeight: '600'
    },
    convertButton: {
        backgroundColor: colors.primary,
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 12,
        marginTop: 24,
        marginBottom: 24
    },
    convertButtondisable: {
        backgroundColor: colors.disable
    }
})
