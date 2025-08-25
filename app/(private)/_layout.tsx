import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { Drawer } from 'expo-router/drawer';

const PrivateLayout = () => {
  return (
    <Drawer>
      <Drawer.Screen
        name="setting-screen"
        options={{
          headerShown: true,
          title: 'Setting Screen',
        }}
      />
    </Drawer>
  );
};

export default PrivateLayout;

const styles = StyleSheet.create({});
