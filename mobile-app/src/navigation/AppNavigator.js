import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import api from "../services/api";
import RoleSelectionScreen from "../screens/RoleSelectionScreen";
import AdminLoginScreen from "../screens/admin/AdminLoginScreen";
import AdminDashboardScreen from "../screens/admin/AdminDashboard";
import StudentLoginScreen from "../screens/student/StudentLoginScreen";
import TeacherLoginScreen from "../screens/teacher/TeacherLoginScreen";
import StudentRegisterScreen from "../screens/student/create_account/StudentRegisterScreen";
import StudentDashboard from "../screens/student/create_account/StudentDashboard";
import StudentDrawer from "./StudentDrawer";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
        <Stack.Screen name="Register" component={StudentRegisterScreen} />
        {/* <Stack.Screen name="Login" component={LoginScreen} /> */}
        <Stack.Screen name="StudentLogin" component={StudentLoginScreen} />
        {/* <Stack.Screen name="StudentDashboard" component={StudentDashboard} /> */}
        <Stack.Screen name="StudentDrawer" component={StudentDrawer} />
        <Stack.Screen name="AdminLogin" component={AdminLoginScreen} />

        <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} />

        <Stack.Screen name="TeacherLogin" component={TeacherLoginScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
