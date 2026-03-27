import { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";

type User = {
  id: number;
  name: string;
  email: string;
};

export default function HomeScreen() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );

        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError("Something went wrong while loading data.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-slate-100">
        <Text className="text-base text-indigo-700 font-semibold">
          Loading users...
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 justify-center items-center bg-slate-100 px-6">
        <Text className="text-base text-center text-red-600 font-medium">
          {error}
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-slate-100 px-4 pt-14">
      <Text className="text-3xl font-bold text-indigo-700 mb-1">User List</Text>
      <Text className="text-sm text-slate-600 mb-5">
        Users fetched from a real API
      </Text>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View className="bg-white p-4 mb-3 rounded-xl border border-indigo-100 shadow-sm">
            <View className="flex-row items-center">
              <View className="w-10 h-10 rounded-full bg-indigo-600 items-center justify-center mr-3">
                <Text className="text-white font-bold text-base">
                  {item.name.charAt(0)}
                </Text>
              </View>

              <View className="flex-1">
                <Text className="text-base font-bold text-slate-800">
                  {item.name}
                </Text>
                <Text className="text-sm text-slate-500 mt-1">
                  {item.email}
                </Text>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
}
