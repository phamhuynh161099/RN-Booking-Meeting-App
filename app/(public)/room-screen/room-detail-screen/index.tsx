import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import RoomDetailComponent from '@/components/custom/room-detail/room-detail.component';
import Drawer from 'expo-router/drawer';
import { Button } from '@/components/ui/button';
import { Stack, useNavigation, useRouter } from 'expo-router';

const RoomDetialScreen = () => {
  const router = useRouter();
  const navigation = useNavigation();

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Detail Room Screen',
        }}
      />
      <View className="flex-1 bg-slate-300">
        <View className="flex-row flex-1 p-4 gap-4">
          <View
            style={{ width: 400 }}
            className={`border-1 rounded-md bg-[#fffffe]/90 shadow-md`}>
            <RoomDetailComponent />
          </View>

          <View className='flex-grow border-1 rounded-md bg-[#fffffe]/90 shadow-md'>

          </View>
        </View>
      </View>
    </>
  );
};

export default RoomDetialScreen;

const styles = StyleSheet.create({});
