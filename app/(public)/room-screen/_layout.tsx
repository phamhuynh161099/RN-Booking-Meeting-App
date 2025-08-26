import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { Stack, useNavigation } from 'expo-router';
import Drawer from 'expo-router/drawer';
import { DrawerToggleButton } from '@react-navigation/drawer';
import { Button } from '@/components/ui/button';

const Layout = () => {
  const navigation = useNavigation();
  return (
    <Stack>
      <Stack.Screen
        name="area-screen"
        options={{
          headerShown: true,
          title: 'Area Screen',
          headerLeft: () => <DrawerToggleButton />,
        }}
      />

      <Stack.Screen
        name="area-detail-screen"
        options={{
          headerShown: true,
          title: 'Detail Area Screen',
          headerLeft: () => <DrawerToggleButton />,
        }}
      />

      <Stack.Screen
        name="room-detail-screen"
        options={{
          headerShown: false,
          title: 'Detail Room Screen',
          headerLeft: () => (
            <Button className='mr-2' onPress={() => navigation.goBack()}>
              <Text className="text-white">Back</Text>
            </Button>
          ),
        }}
      />
    </Stack>
  );
};

export default Layout;

const styles = StyleSheet.create({});
