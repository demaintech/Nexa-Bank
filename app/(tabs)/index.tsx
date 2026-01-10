import AdCarousel from "@/components/home/AdCarousel";
import Dashboard from "@/components/home/Dashboard";
import Service from "@/components/home/Service";
import Transactions from "@/components/home/Transactions";
import { FontAwesome, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router } from "expo-router";
import React from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = () => {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  return (
    <View
      style={{
        flex: 1,
        position: "relative",
        backgroundColor: "#3A2639",
      }}
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <SafeAreaView
          style={{
            width: "100%",
            paddingBottom: 30,
            backgroundColor: "#3A2639",
          }}
        >
          {/* Header Section */}
          <View style={styles.header}>
            {/* Left Header */}
            <View style={styles.leftHeader}>
              <TouchableOpacity onPress={() => router.push('/profile')}>
                <View>
                  <Image
                    source={require("@/assets/images/avatar.png")}
                    style={{ width: 30, height: 30 }}
                  />
                </View>
              </TouchableOpacity>
              <View>
                <Text style={styles.username}>Hey, Artisan</Text>
              </View>
            </View>

            {/* Right Header */}
            <View style={styles.rightHeader}>
              <TouchableOpacity onPress={() => router.push('/support')}>
                <View>
                  <MaterialIcons size={25} color="#fff" name="support-agent" />
                </View>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => router.push('/scan')}>
                <View>
                  <Ionicons size={25} color="#fff" name="scan" />
                </View>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => router.push('/notifications')}>
                <View>
                  <FontAwesome size={25} color="#fff" name="bell" />
                </View>
              </TouchableOpacity>
            </View>
          </View>

          {/* Dashboard */}
          <View style={{ width: "100%" }}>
            <Dashboard />
          </View>

  
        </SafeAreaView>

        <View style={{ backgroundColor: "white", flex: 1 }}>
          {/* Service */}
          <View style={{ width: "100%" }}>
            <Service />
          </View>

          {/* Transactions */}
          <View style={{ width: "100%" }}>
            <Transactions />
          </View>

           {/* Ad */}
        <View style={{ width: "100%" }}>
          <AdCarousel />
        </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  content: { flexGrow: 1, height: "auto" },

  header: {
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 4,
  },

  leftHeader: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 8,
    gap: 6,
  },

  username: {
    color: "white",
    fontSize: 15,
  },

  rightHeader: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingRight: 16,
  },

  headerIcons: {
    width: 40,
    height: 40,
    borderRadius: 100,
    backgroundColor: "#F2D9EE",
    justifyContent: "center",
    alignItems: "center",
  },
});
