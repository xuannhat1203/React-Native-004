import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import WizardForm from "./WizardForm";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="WizardForm"
          component={WizardForm}
          options={{ title: "Form Khảo Sát" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
