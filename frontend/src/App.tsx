// src/App.tsx
import React from "react";
import { ChakraProvider } from "@chakra-ui/react";
import PersonForm from "./components/PersonForm";

function App() {
  return (
    <ChakraProvider>
      <PersonForm />
    </ChakraProvider>
  );
}

export default App;