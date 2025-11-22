import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Telas
import StudentLogin from '../screens/StudentLogin';
import StudentHome from '../screens/StudentHome';
import ShopScreen from '../screens/ShopScreen'; 
import TeacherHome from '../screens/TeacherHome'; 
import Financeiro from '../screens/Financeiro';
import StudentRegister from '../screens/StudentRegister';
import ShopScreen from '../screens/ShopScreen';
<Stack.Screen name="Shop" component={ShopScreen} />



const Stack = createNativeStackNavigator();

export default function RootStack(){
  return (
    <Stack.Navigator initialRouteName="StudentLogin" screenOptions={{ headerShown: false }}>
      {/* Telas do aluno */}
      <Stack.Screen name="StudentLogin" component={StudentLogin} />
      <Stack.Screen name="StudentHome" component={StudentHome} />
      <Stack.Screen name="Shop" component={ShopScreen} />
      <Stack.Screen name="StudentRegister" component={StudentRegister} />


      {/* Telas do professor */}
      <Stack.Screen name="TeacherHome" component={TeacherHome} />
      <Stack.Screen name="Financeiro" component={Financeiro} />
    </Stack.Navigator>
  );
}
