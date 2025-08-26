import AreaDetailComponent from '@/components/custom/area-screen/area-detail.component';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const AreaScreen = () => {
  const router = useRouter();

  return (
    <View className="flex-1 bg-slate-300 pt-2">
      <View className="h-[60px] px-2">
        <View className="h-full w-full items-center justify-center rounded-md bg-white shadow-md">
          <Text className="text-black">This is fiiter block</Text>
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
              pathname: '/(public)/room-screen/area-detail-screen',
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
            <AreaDetailComponent />
          </View>
        </TouchableOpacity>

        <View
          style={{ width: 400 }}
          className={`border-1 flex-1 rounded-md bg-[#fffffe]/90 shadow-md`}>
          <AreaDetailComponent />
        </View>

        <View
          style={{ width: 400 }}
          className={`border-1 flex-1 rounded-md bg-[#fffffe]/90 shadow-md`}>
          <AreaDetailComponent />
        </View>

        <View
          style={{ width: 400 }}
          className={`border-1 flex-1 rounded-md bg-[#fffffe]/90 shadow-md`}>
          <AreaDetailComponent />
        </View>

        <View
          style={{ width: 400 }}
          className={`border-1 flex-1 rounded-md bg-[#fffffe]/90 shadow-md`}>
          <AreaDetailComponent />
        </View>
      </ScrollView>
    </View>
  );
};

export default AreaScreen;

const styles = StyleSheet.create({});
