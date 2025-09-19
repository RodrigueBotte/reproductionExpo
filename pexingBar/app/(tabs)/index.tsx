import { View } from 'react-native';
import  NavBar  from "@/components/ui/navBar";
import Header from '@/components/ui/header';

export default function HomeScreen() {
  return (
        <View style={{ flex: 1 , backgroundColor: '#2d005d' }}>
          <NavBar logo={require('@/assets/images/logo.png')} menuBurger={require('../../assets/images/menuBurger.png')}></NavBar>
          <Header bgImage={require('@/assets/images/pixelBar.jpg')}></Header>
        </View>
  );
}
