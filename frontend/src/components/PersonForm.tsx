// src/components/PersonForm.tsx
import React, { useState } from "react";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  VStack,
  Heading,
  useToast,
} from "@chakra-ui/react";
import axios from "axios";

interface PersonData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  birthDate: string;
}

const PersonForm: React.FC = () => {
  // Estado para los campos del formulario
  const [formData, setFormData] = useState<PersonData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    birthDate: "",
  });

  // Hook de Chakra para mostrar alertas visuales
  const toast = useToast();

  // Función que maneja el cambio de los campos de texto
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Función que maneja el envío del formulario
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const apiBase = import.meta.env.VITE_API_URL || "http://localhost:4000";

      // 🔹 Aquí cambia la URL por la del backend que estás corriendo
      const res = await axios.post(apiBase + "/api/people", formData);

      toast({
        title: "Datos guardados con éxito 🎉",
        description: "La persona se ha registrado en la base de datos.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      // Opcional: limpiar los campos
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        address: "",
        birthDate: "",
      });

      console.log("Respuesta del backend:", res.data);
    } catch (error) {
      toast({
        title: "Error al guardar los datos 😢",
        description:
          "Revisa la conexión con el servidor o los datos ingresados.",
        status: "error",
        duration: 4000,
        isClosable: true,
      });
    }
  };

  return (
    <Box
      maxW="500px"
      mx="auto"
      mt={10}
      p={6}
      borderWidth="1px"
      borderRadius="lg"
      boxShadow="md"
    >
      <Heading mb={6} textAlign="center" size="lg">
        Registro de Persona
      </Heading>

      <form onSubmit={handleSubmit}>
        <VStack spacing={4}>
          <FormControl isRequired>
            <FormLabel>Nombre</FormLabel>
            <Input
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="Ej: Juan"
            />
          </FormControl>

          <FormControl>
            <FormLabel>Apellido</FormLabel>
            <Input
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Ej: Pérez"
            />
          </FormControl>

          <FormControl>
            <FormLabel>Email</FormLabel>
            <Input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Ej: juanperez@email.com"
            />
          </FormControl>

          <FormControl>
            <FormLabel>Teléfono</FormLabel>
            <Input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Ej: +55 41 99999-8888"
            />
          </FormControl>

          <FormControl>
            <FormLabel>Dirección</FormLabel>
            <Input
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Ej: Rua das Flores, 123"
            />
          </FormControl>

          <FormControl>
            <FormLabel>Fecha de nacimiento</FormLabel>
            <Input
              name="birthDate"
              type="date"
              value={formData.birthDate}
              onChange={handleChange}
            />
          </FormControl>

          <Button type="submit" colorScheme="teal" width="full">
            Guardar
          </Button>
        </VStack>
      </form>
    </Box>
  );
};

export default PersonForm;
