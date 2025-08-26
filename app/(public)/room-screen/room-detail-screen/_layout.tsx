import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { Stack, useNavigation } from 'expo-router';
import { Button } from '@/components/ui/button';

const Layout = () => {
  const navigation = useNavigation();
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerShown: true,
          title: 'Detail Room Screen',
          headerLeft: () => (
            <Button className="mr-2" onPress={() => navigation.goBack()}>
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
