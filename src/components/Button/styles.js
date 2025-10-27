import { StyleSheet } from 'react-native';
import { colors } from '../../styles/colors';

export const styles = StyleSheet.create({
    button: {
        backgroundColor: colors.inputBackground,
        paddingVertical: 8,
        paddingHorizontal: 16,
        margin: 4,
        borderRadius: 8,
    },

    buttonText: {
        color: colors.text,
        fontWeight: '500',
    },

    buttonPrimary:{
        backgroundColor: colors.primary
    },
  
    buttonSecunary:{
        backgroundColor: colors.secondary
    }

});