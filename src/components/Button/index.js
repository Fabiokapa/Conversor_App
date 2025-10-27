import  {Text, TouchableOpacity } from 'react-native';
import {styles} from './styles';
import {colors} from '../../styles/colors';

export function Button({variant = "primary",  onPress}) {
    return (

      <TouchableOpacity style={[
                  onPress={onPress},
                  styles.button,
                  variant === "primary" ? styles.buttonPrimary :styles.buttonSecunary,
              ]}>

              <Text style={styles.buttonText}>
                  Clica aqui
              </Text>
      </TouchableOpacity>

    )
}