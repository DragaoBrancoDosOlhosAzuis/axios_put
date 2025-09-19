import React, { useState, useEffect } from "react";
import { View, Text, Button, FlatList, StyleSheet, Alert } from "react-native";
import axios from "axios";

export default function App() {
  const [users, setUsers] = useState([]);
  const API = "http://10.110.12.17:3000/users";
  const fetchUsers = async () => {
    try {
      const response = await axios.get(API);
      if (response.data) {
        setUsers(response.data);
      }
    } catch (error) {
      console.error("Erro GET:", error);
      Alert.alert("Erro", "Não foi possível carregar os usuários.");
    }
  };
  const updateUser = async (id) => {
    try {
      const response = await axios.put(`${API}/${id}`, {
        name: "Nome Atualizado",
        email: "Email Atualizado"
      });

      if (response.data) {
        setUsers((prevUsers) =>
          prevUsers.map((u) => (u.id === id ? response.data : u))
        );
      }
    } catch (error) {
      console.error("Erro PUT:", error);
      Alert.alert("Erro", "Não foi possível atualizar o usuário.");
    }
  };
  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>PUT - Atualizar Usuários</Text>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id?.toString() ?? Math.random().toString()}
        renderItem={({ item }) => (
          <View style={styles.userItem}>
            <Text>{item.name} - {item.email}</Text>
            <Button title="Atualizar" onPress={() => updateUser(item.id)} />
          </View>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  userItem: {
    marginVertical: 10,
  },
});
