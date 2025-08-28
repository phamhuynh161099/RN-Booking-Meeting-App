import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import {
  Calendar,
  MessageSquare,
  Mic,
  PersonStanding,
  TvMinimalIcon,
  Wifi,
} from 'lucide-react-native';
import { useRouter } from 'expo-router';

export interface IRoomDetailComponent {}

const RoomDetailComponent = ({}: IRoomDetailComponent) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const router = useRouter()

  const roomImages = [
    'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1497366412874-3415097a27e7?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1541746972996-4e0b0f93e586?w=400&h=300&fit=crop',
  ];

  const roomFeatures = [
    { icon: <TvMinimalIcon className="h-4 w-4" />, label: 'Video Conference' },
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
            className="h-64 w-full"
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
            <View className="mb-0 flex-row justify-between">
              <Text className="mb-2 text-3xl font-bold text-foreground">Lotus</Text>
              <View className="mb-2 flex-row items-center space-x-4">
                <View className="flex-row items-center">
                  <PersonStanding className="h-5 w-5 text-muted-foreground" />
                  <Text className="text-base font-medium">20 People</Text>
                </View>
              </View>
            </View>

            <View className="my-2">
              <Pressable onPress={()=>{
                router.navigate('/(public)/timeline-screen')
              }}>
                <View className='border border-sky-500 p-2 rounded-full'>
                  <Text className='text-sky-500 font-bold text-center'>View Schedule</Text>
                </View>
              </Pressable>
            </View>

            {/* Room Features Icons */}
            <View>
              <Text className="mb-2 text-base font-semibold text-foreground">Features</Text>
              <View className="mb-6 flex-row items-center gap-2 space-x-6">
                {roomFeatures.map((feature, index) => (
                  <View key={index} className="flex-col items-center">
                    <View className="mb-1 rounded-full bg-sky-200 p-2">{feature.icon}</View>
                  </View>
                ))}
              </View>
            </View>

            {/* Description */}
            <View className="mb-6">
              <Text className="text-base leading-6 text-muted-foreground">
                A meeting room is a space usually set aside for people to get together, often
                informally to hold meetings, for issues to be discussed, priorities set and
                decisions made. Fit less than 4 people.
              </Text>
            </View>

            {/* Usability Section */}
            <View className="mb-8">
              <Text className="mb-4 text-lg font-semibold text-foreground">Usability</Text>

              <View className="space-y-3">
                {/* Time Available */}
                <View className="flex-row items-center">
                  <View className="mr-3 h-5 w-5 items-center justify-center">
                    <View className="relative h-4 w-4 rounded-full border-2 border-muted-foreground">
                      <View className="absolute inset-1 rounded-full bg-muted-foreground" />
                    </View>
                  </View>
                  <Text className="text-base text-foreground">08:00 - 18:00</Text>
                </View>

                {/* Advance Booking */}
                <View className="flex-row items-center">
                  <View className="mr-3 h-5 w-5 items-center justify-center">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                  </View>
                  <Text className="text-base text-foreground">
                    Requires 2 weeks booking in advanced
                  </Text>
                </View>

                {/* Quick Booking */}
                <View className="flex-row items-center">
                  <View className="mr-3 h-5 w-5 items-center justify-center">
                    <View className="relative h-4 w-4 rounded-full border-2 border-muted-foreground">
                      <View className="absolute left-1.5 top-1 h-2 w-1 rotate-45 transform border-b-2 border-r-2 border-muted-foreground" />
                    </View>
                  </View>
                  <Text className="text-base text-foreground">Can book up to 30 minutes</Text>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </>
  );
};

export default RoomDetailComponent;

const styles = StyleSheet.create({});
