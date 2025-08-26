import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import { Calendar, MapPin, MessageSquare, Mic, Table, Wifi } from 'lucide-react-native';

export interface IRoomDetailComponent {}

const AreaDetailComponent = ({}: IRoomDetailComponent) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const roomImages = [
    'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1497366412874-3415097a27e7?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1541746972996-4e0b0f93e586?w=400&h=300&fit=crop',
  ];

  const roomFeatures = [
    { icon: <MessageSquare className="h-4 w-4" />, label: 'Video Conference' },
    { icon: <Wifi className="h-4 w-4" />, label: 'High-speed WiFi' },
    { icon: <Mic className="h-4 w-4" />, label: 'Audio System' },
  ];

  return (
    <>
      <View className="flex-1">
        {/* Room Image Carousel */}
        <View className="relative p-2">
          <Image
            source={{ uri: roomImages[currentImageIndex] }}
            className="h-64 w-full rounded-md"
            resizeMode="cover"
          />

          {/* Image Indicators */}
          <View className="absolute bottom-4 left-1/2 -translate-x-1/2 transform flex-row space-x-2">
            {roomImages.map((_, index) => (
              <View
                key={index}
                className={`h-2 w-2 rounded-full ${
                  index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </View>
        </View>

        {/* Room Details */}
        <ScrollView className="flex-1">
          <View className="px-6 py-6">
            {/* Room Title and Details */}
            <View className="mb-0">
              <Text className="mb-2 text-2xl font-bold text-foreground">HSV/GA</Text>
              <View className="mb-4 flex-col gap-1 space-x-4">
                <View className="flex-row items-center">
                  <MapPin className="h-4 w-4" color={'#6b7280'} />
                  <Text className="text-base font-medium text-gray-600">Factory 1 /1F</Text>
                </View>
                <View className="flex-row items-center">
                  <Table className="h-4 w-4 text-muted-foreground" color={'#6b7280'}/>
                  <Text className="text-base font-medium text-gray-600">
                    Availiable Meeting Room
                  </Text>
                  <Text className="ml-2 text-base font-medium text-gray-500">
                    <Text className="text-2xl text-green-500">6</Text>
                    /6
                  </Text>
                </View>
              </View>
            </View>

            <View className="mb-4 h-1 w-full bg-black/20 shadow-md" />

            {/* Description */}
            <View className="mb-6">
              <Text className="text-base leading-6 text-muted-foreground">
                A meeting room is a space usually set aside for people to get together, often
                informally to hold meetings, for issues to be discussed, priorities set and
                decisions made. Fit less than 4 people.
              </Text>
            </View>

            <View className="mb-4 h-1 w-full bg-black/20 shadow-md" />
          </View>
        </ScrollView>
      </View>
    </>
  );
};

export default AreaDetailComponent;

const styles = StyleSheet.create({});
