import { StyleSheet, Text, View, ScrollView} from "react-native";
import { colors  }  from "./src/styles/colors";


export const styles = StyleSheet.create({
    container: {
            flex: 1,
            backgroundColor: colors.background,
            alignItems: 'center',   
            justifyContent: 'center',
    },
    ScrollView:{
        flexGrow:1
    },
    content: {
        flex:1,
        paddingHorizontal:24,
        paddingTop:24,
        paddingBottom:24,
    },
    header: {
        marginBottom:32,
    },
    title:{
        fontSize: 32,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 8,
    },
    subTitle:{ 
        color: colors.text,
        fontSize:16,
    },
    card:{
        backgroundColor: colors.cardBackground,
        borderRadius:16,
        marginBottom:24,
        padding:24,
    },
    label:{
        color: colors.textSecondary,
        marginBottom:8,
        fontSize: 14,
    },
    currency:{
        display: 'flex',
    },

    cardTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 8,
    },
    cardSubtitle: {
        color: colors.textSecondary,
        fontSize: 16,
    },
});