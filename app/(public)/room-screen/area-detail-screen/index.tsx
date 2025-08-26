import { Button } from '@/components/ui/button';
import { useGlobalSearchParams, useLocalSearchParams, useRouter } from 'expo-router';
import Drawer from 'expo-router/drawer';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useNavigation } from '@react-navigation/native';
import RoomDetailComponent from '@/components/custom/room-detail/room-detail.component';

const AreaDetailScreen = () => {
  const router = useRouter();
  const navigation = useNavigation();

  return (
    <>
      <Drawer.Screen
        options={{
          title: '123',
        }}
      />
      <View className="flex-1 bg-slate-300 pt-2">
        <View className="h-[60px] px-2">
          <View className="h-full w-full items-start justify-center rounded-md bg-white px-2 shadow-md">
            <Button onPress={() => navigation.goBack()}>
              <Text className="text-white">Back</Text>
            </Button>
          </View>
        </View>

        <ScrollView
          className="flex-1"
          contentContainerStyle={{
            paddingHorizontal: 10,
            paddingVertical: 10,
            gap: 10,
            marginBottom: 20,
          }}
          horizontal>
          <TouchableOpacity
            onPress={() => {
              //@ts-ignore
              router.navigate({
                pathname: '/(public)/room-screen/room-detail-screen' as any,
                params: {
                  id: '123',
                  name: 'Living Room',
                  type: 'bedroom',
                },
              });
            }}>
            <View
              style={{ width: 400 }}
              className={`border-1 flex-1 rounded-md bg-[#fffffe]/90 shadow-md`}>
              <RoomDetailComponent />
            </View>
          </TouchableOpacity>

          <View
            style={{ width: 400 }}
            className={`border-1 flex-1 rounded-md bg-[#fffffe]/90 shadow-md`}>
            <RoomDetailComponent />
          </View>

          <View
            style={{ width: 400 }}
            className={`border-1 flex-1 rounded-md bg-[#fffffe]/90 shadow-md`}>
            <RoomDetailComponent />
          </View>

          <View
            style={{ width: 400 }}
            className={`border-1 flex-1 rounded-md bg-[#fffffe]/90 shadow-md`}>
            <RoomDetailComponent />
          </View>

          <View
            style={{ width: 400 }}
            className={`border-1 flex-1 rounded-md bg-[#fffffe]/90 shadow-md`}>
            <RoomDetailComponent />
          </View>
        </ScrollView>
      </View>
    </>
  );
};

export default AreaDetailScreen;

const styles = StyleSheet.create({});
