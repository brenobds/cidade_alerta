import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import uuid from 'react-native-uuid';

const OcorrenciasContext = createContext(null);
const KEY = '@cidade_alerta:ocorrencias';

export function OcorrenciasProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (raw) setItems(JSON.parse(raw));
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const persist = useCallback(async (list) => {
    setItems(list);
    await AsyncStorage.setItem(KEY, JSON.stringify(list));
  }, []);

  const add = async (data) => {
    const novo = {
      id: uuid.v4(),
      status: 'pendente',
      criadoEm: new Date().toISOString(),
      ...data,
    };
    await persist([novo, ...items]);
    return novo;
  };

  const update = async (id, patch) => {
    const list = items.map((it) => (it.id === id ? { ...it, ...patch } : it));
    await persist(list);
  };

  const remove = async (id) => {
    await persist(items.filter((it) => it.id !== id));
  };

  return (
    <OcorrenciasContext.Provider value={{ items, loading, add, update, remove }}>
      {children}
    </OcorrenciasContext.Provider>
  );
}

export const useOcorrencias = () => useContext(OcorrenciasContext);
