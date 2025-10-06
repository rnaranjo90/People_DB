// src/components/PeopleList.tsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Box, Button, HStack, VStack, Text } from '@chakra-ui/react';

type Person = {
  _id: string;
  firstName: string;
  lastName?: string;
  email?: string;
  createdAt?: string;
};

export default function PeopleList() {
  const [people, setPeople] = useState<Person[]>([]);
  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:4000';

  const fetchPeople = async () => {
    try {
      const res = await axios.get(`${apiBase}/api/people`);
      setPeople(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPeople();
    const handler = () => fetchPeople();
    window.addEventListener('person:created', handler);
    return () => window.removeEventListener('person:created', handler);
  }, []);

  const downloadPdf = async (id: string, name: string) => {
    try {
      const res = await fetch(`${apiBase}/api/people/${id}/pdf`);
      if (!res.ok) throw new Error('Error al generar PDF');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${name}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      alert('No se pudo generar el PDF.');
    }
  };

  return (
    <Box w="100%" p={4}>
      <VStack spacing={3} align="stretch">
        {people.length === 0 && <Text>No hay personas registradas.</Text>}
        {people.map(p => (
          <HStack key={p._id} justify="space-between" p={3} borderWidth={1} borderRadius="md">
            <Text>{p.firstName} {p.lastName || ''} — {p.email || '-'}</Text>
            <Button size="sm" onClick={() => downloadPdf(p._id, `${p.firstName}_${p.lastName || 'person'}`)}>Exportar PDF</Button>
          </HStack>
        ))}
      </VStack>
    </Box>
  );
}