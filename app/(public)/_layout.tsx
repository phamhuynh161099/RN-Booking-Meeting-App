import { StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { Drawer } from 'expo-router/drawer';

const PublicLayout = () => {
  useEffect(() => {
    console.log('::check auth in here');
  }, []);

  return (
    <Drawer>
      <Drawer.Screen
        name="index"
        options={{
          headerShown: true,
          title: 'Index',
        }}
      />
      <Drawer.Screen
        name="room-screen"
        options={{
          headerShown: true,
          title: 'Room Screen',
        }}
      />
    </Drawer>
  );
};

export default PublicLayout;

const styles = StyleSheet.create({});
