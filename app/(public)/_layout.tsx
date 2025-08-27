import { Linking, StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from '@react-navigation/drawer';

function CustomDrawerContent(props: DrawerContentComponentProps) {
  return (
    <DrawerContentScrollView {...props}>
      <DrawerItemList {...props} />
      <DrawerItem
        label="Help"
        onPress={() => Linking.openURL('https://mywebsite.com/help')}
      />
    </DrawerContentScrollView>
  );
}

const PublicLayout = () => {
  useEffect(() => {
    console.log('::check auth in here');
  }, []);

  return (
    <Drawer drawerContent={CustomDrawerContent}>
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
          headerShown: false,
          title: 'Room Screen',
        }}
      />
      <Drawer.Screen
        name="timeline-screen"
        options={{
          // drawerItemStyle: { display: 'none' },
          headerShown: true,
          title: 'Timeline Screen',
        }}
      />
      {/* <Drawer.Screen
        name=""
        options={{
          // drawerItemStyle: { display: 'none' },
          headerShown: true,
          title: 'Main Screen',
        }}
        
      /> */}
    </Drawer>
  );
};

export default PublicLayout;

const styles = StyleSheet.create({});
