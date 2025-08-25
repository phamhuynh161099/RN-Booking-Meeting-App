import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'expo-router';

const IndexPage = () => {
  const router = useRouter();
  const onPressRedirect = () => {
    router.replace('/(public)/room-screen');
  };

  return (
    <View>
      <Text>Public Layout</Text>
      <Button onPress={onPressRedirect}>
        <Text className="text-white">Press To Redirect Room Screen</Text>
      </Button>
    </View>
  );
};

export default IndexPage;

const styles = StyleSheet.create({});
