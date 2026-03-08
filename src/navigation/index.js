import { NavigationContainer } from '@react-navigation/native';

import LoginScreen from '../screens/LoginScreen.jsx'; // Tem que ter .jsx
import CadastroScreen from '../screens/CadastroScreen.jsx'; // Tem que ter .jsx
import HomeScreen from '../screens/HomeScreen.jsx'; // Tem que ter .jsx
import DetalhesScreen from '../screens/DetalhesScreen.jsx'; // Tem que ter .jsx
import AvaliarScreen from '../screens/AvaliarScreen.jsx'; // Tem que ter .jsx
import Loading from '../components/Loading.jsx'; // Tem que ter .jsx
// ... resto do código
import { observarAuth } from '../services/auth'; // Esse deixa sem extensão pois é .js

const Stack = createNativeStackNavigator();

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Cadastro" component={CadastroScreen} />
    </Stack.Navigator>
  );
}

function AppStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Detalhes" component={DetalhesScreen} />
      <Stack.Screen name="Avaliar" component={AvaliarScreen} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const [usuario, setUsuario] = useState(undefined);

  useEffect(() => {
    const unsubscribe = observarAuth(setUsuario);
    return unsubscribe;
  }, []);

  if (usuario === undefined) {
    return <Loading fullscreen label="Carregando sessão..." />;
  }

  return (
    <NavigationContainer>
      {usuario ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
}
