import { Button } from '@/components/ui/button';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Lock,
  LockOpen,
  MailOpen,
  Pencil,
  Pin,
  RemoveFormatting,
  Trash2,
  X,
} from 'lucide-react-native';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ScrollView,
  View,
  Dimensions,
  TouchableOpacity,
  Text,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from 'react-native';

interface Event {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  date: string;
  color?: string;
}

interface TimeSlot {
  hour: number;
  display: string;
  military: string;
}

interface WeekDay {
  date: Date;
  dayName: string;
  dayNumber: number;
  isToday: boolean;
  isWeekend: boolean;
}

const TIME_REFRESH: number = 60 * 1000; // Update mỗi 1 phút
const HOUR_HEIGHT: number = 120;

const TimelineScreen: React.FC = () => {
  const scrollViewRef = useRef<ScrollView>(null);
  const timeScrollRef = useRef<ScrollView>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [viewDate, setViewDate] = useState(new Date());
  const [autoScroll, setAutoScroll] = useState<boolean>(true);
  const [isInitialScroll, setIsInitialScroll] = useState<boolean>(true);

  // Screen dimensions
  const screenWidth = Dimensions.get('window').width;
  const dayWidth = Math.floor((screenWidth - 100) / 7);

  // Generate time slots (từ 6 AM đến 11 PM)
  const timeSlots: TimeSlot[] = [];
  for (let hour = 6; hour <= 23; hour++) {
    timeSlots.push({
      hour,
      display: hour === 12 ? '12 pm' : hour > 12 ? `${hour - 12} pm` : `${hour} am`,
      military: `${hour.toString().padStart(2, '0')}:00`,
    });
  }

  // Generate week days
  const getWeekDays = (date: Date): WeekDay[] => {
    const startOfWeek = new Date(date);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day;
    startOfWeek.setDate(diff);

    const weekDays: WeekDay[] = [];
    for (let i = 0; i < 7; i++) {
      const currentDay = new Date(startOfWeek);
      currentDay.setDate(startOfWeek.getDate() + i);

      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const isToday = currentDay.toDateString() === new Date().toDateString();

      weekDays.push({
        date: currentDay,
        dayName: dayNames[currentDay.getDay()],
        dayNumber: currentDay.getDate(),
        isToday,
        isWeekend: currentDay.getDay() === 0 || currentDay.getDay() === 6,
      });
    }
    return weekDays;
  };

  const weekDays = getWeekDays(viewDate);

  // Fake Data Evt
  const events: Event[] = [
    {
      id: '0',
      title: 'Team Meeting ::1',
      startTime: '12:19',
      endTime: '13:20',
      date: new Date().toDateString(),
      color: 'bg-sky-500/80',
    },
    {
      id: '1',
      title: 'Team Meeting',
      startTime: '13:19',
      endTime: '14:30',
      date: new Date().toDateString(),
      color: 'bg-blue-500/80',
    },
    {
      id: '2',
      title: 'Project Review',
      startTime: '15:00',
      endTime: '16:30',
      date: new Date().toDateString(),
      color: 'bg-green-500/80',
    },
  ];

  // Fixed: Auto scroll to current time
  const scrollToCurrentTime = useCallback(
    (force = false) => {
      // Allow scroll on initial load or when autoScroll is enabled or when forced
      if (!autoScroll && !isInitialScroll && !force) return;

      const now = new Date();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();

      console.log('Attempting to scroll to:', currentHour, ':', currentMinute);

      // Scroll even if outside business hours for testing
      // if (currentHour < 6 || currentHour > 23) {
      //   console.log('Outside business hours, not scrolling');
      //   return;
      // }

      // Calculate scroll position
      let scrollPosition = 0;

      if (currentHour >= 6) {
        // Find how many hours since 6 AM
        const hoursSince6AM = currentHour - 6;
        scrollPosition = hoursSince6AM * HOUR_HEIGHT + (currentMinute * HOUR_HEIGHT) / HOUR_HEIGHT;
      }

      // Adjust scroll position to show some context above current time
      const contextHeight = HOUR_HEIGHT; // Show 1 hour above current time
      scrollPosition = Math.max(0, scrollPosition - contextHeight);

      console.log('Calculated scroll position:', scrollPosition);

      // Scroll both scroll views
      if (timeScrollRef.current) {
        timeScrollRef.current.scrollTo({
          y: scrollPosition,
          animated: !isInitialScroll, // No animation for initial scroll
        });
      }

      if (scrollViewRef.current) {
        scrollViewRef.current.scrollTo({
          y: scrollPosition,
          animated: !isInitialScroll,
        });
      }

      // Mark initial scroll as complete
      if (isInitialScroll) {
        setIsInitialScroll(false);
      }
    },
    [autoScroll, isInitialScroll]
  );

  // Update current time and scroll
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      scrollToCurrentTime();
    }, TIME_REFRESH);

    return () => clearInterval(timer);
  }, [scrollToCurrentTime]);

  // Initial scroll when component mounts
  useEffect(() => {
    const initialScrollTimer = setTimeout(() => {
      console.log('Initial scroll triggered');
      scrollToCurrentTime(true); // Force initial scroll
    }, 1000); // Wait for component to fully render

    return () => clearTimeout(initialScrollTimer);
  }, [scrollToCurrentTime]);

  // Get current time position for red line indicator
  const getCurrentTimePosition = (): number => {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    if (currentHour < 6 || currentHour > 23) return 0;

    const hoursSince6AM = currentHour - 6;
    return hoursSince6AM * HOUR_HEIGHT + (currentMinute * HOUR_HEIGHT) / HOUR_HEIGHT;
  };

  // Render event blocks
  const renderEvents = (dayDate: Date) => {
    const dayEvents = events.filter((event) => event.date === dayDate.toDateString());

    return dayEvents.map((event) => {
      const [startHour, startMinute] = event.startTime.split(':').map(Number);
      const [endHour, endMinute] = event.endTime.split(':').map(Number);

      if (startHour < 6 || startHour > 23) return null;

      const startHoursSince6AM = startHour - 6;
      const endHoursSince6AM = endHour - 6;

      const top = startHoursSince6AM * HOUR_HEIGHT + (startMinute * HOUR_HEIGHT) / HOUR_HEIGHT;
      const bottom = endHoursSince6AM * HOUR_HEIGHT + (endMinute * HOUR_HEIGHT) / HOUR_HEIGHT;
      const height = bottom - top;

      return (
        <TouchableOpacity
          onPressIn={() => {
            console.log('Event tapped:', event.title);
            setIsModalTLDetailVisible(true);
          }}
          key={event.id}
          className={`absolute ${event.color || 'bg-sky-500'} mx-1 rounded-md p-2 opacity-90`}
          style={{
            top: top,
            height: Math.max(height, 30),
            left: 4,
            right: 4,
          }}
          onPress={() => {
            console.log('Event tapped:', event.title);
          }}>
          <Text className="text-xl font-semibold text-black" numberOfLines={1}>
            {event.title}
          </Text>
          <Text className="text-xs text-white opacity-90">{event.startTime}</Text>
        </TouchableOpacity>
      );
    });
  };

  // Navigation functions
  const goToPreviousWeek = () => {
    const newDate = new Date(viewDate);
    newDate.setDate(newDate.getDate() - 7);
    setViewDate(newDate);
  };

  const goToNextWeek = () => {
    const newDate = new Date(viewDate);
    newDate.setDate(newDate.getDate() + 7);
    setViewDate(newDate);
  };

  const goToToday = () => {
    setViewDate(new Date());
    setIsInitialScroll(true);
    setTimeout(() => {
      scrollToCurrentTime(true);
    }, 300);
  };

  // Toggle auto scroll with immediate effect
  const toggleAutoScroll = () => {
    const newAutoScroll = !autoScroll;
    setAutoScroll(newAutoScroll);

    // If enabling auto scroll, immediately scroll to current time
    if (newAutoScroll) {
      setTimeout(() => {
        scrollToCurrentTime(true);
      }, 100);
    }
  };

  //Start::Timeline modal
  const [isModalBookingVisible, setIsModalBookingVisible] = useState<boolean>(false);
  const arrayDuration: { label: string; val: string }[] = [
    { label: '30mins', val: '30' },
    { label: '1hour', val: '60' },
    { label: '2hour', val: '120' },

    { label: '30mins', val: '30' },
    { label: '1hour', val: '60' },
    { label: '2hour', val: '120' },
  ];
  //End::Timeline modal

  //Start::Timeline modal TL = Timeline
  const [isModalTLDetailVisible, setIsModalTLDetailVisible] = useState<boolean>(true);
  //End::Timeline modal TL = Timeline

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="border-b border-border bg-card px-4 py-3">
        <View className="flex-row items-center justify-between">
          <Text className="text-lg font-bold text-foreground">HSV LOTUS / FACTORY 1 / 1F</Text>
          <View className="flex-row items-center gap-2 space-x-2">
            <Button size="sm" onPress={toggleAutoScroll}>
              {autoScroll ? (
                <Lock className="size-4" color={'#fff'} />
              ) : (
                <LockOpen className="size-4" color={'#fff'} />
              )}
              <Text className="text-white">Auto Scroll</Text>
            </Button>
            <Button className="rounded-full border-2" size="sm" onPress={goToPreviousWeek}>
              <Text>
                <ChevronLeft className="size-4" color={'#fff'} />
              </Text>
            </Button>
            <Button variant="ghost" size="sm" onPress={goToToday}>
              <Text className="text-black">Today</Text>
            </Button>
            <Button className="rounded-full border-2" size="sm" onPress={goToNextWeek}>
              <Text className="">
                <ChevronRight className="size-4" color={'#fff'} />
              </Text>
            </Button>
          </View>
        </View>
      </View>

      {/* Week Header */}
      <View className="flex-row border-b border-border bg-card">
        <View style={{ width: 100 }} className="justify-center border-r border-border p-2">
          <Text className="text-center text-xs font-medium text-muted-foreground">Time</Text>
        </View>

        {weekDays.map((day, index) => (
          <View
            key={index}
            style={{ width: dayWidth }}
            className={`items-center justify-center border-r border-border p-3 ${
              day.isToday ? 'bg-primary/10' : ''
            }`}>
            <Text
              className={`text-2xl font-bold ${
                day.isToday ? 'text-primary' : day.isWeekend ? 'text-red-500' : 'text-foreground'
              }`}>
              {day.dayNumber}
            </Text>
            <Text
              className={`text-xs font-medium ${
                day.isToday ? 'text-primary' : 'text-muted-foreground'
              }`}>
              {day.dayName}
            </Text>
          </View>
        ))}
      </View>

      {/* Timeline Content */}
      <View className="flex-1 flex-row">
        {/* Time Column */}
        <View style={{ width: 100 }} className="border-r border-border bg-card">
          <ScrollView
            ref={timeScrollRef}
            showsVerticalScrollIndicator={false}
            scrollEventThrottle={16}>
            <View style={{ height: timeSlots.length * HOUR_HEIGHT }}>
              {timeSlots.map((time, index) => (
                <View
                  key={time.hour}
                  style={{ height: HOUR_HEIGHT }}
                  className="justify-center border-b border-border px-3">
                  <Text className="text-xs font-medium text-muted-foreground">{time.display}</Text>
                  <Text className="text-xs text-muted-foreground/70">{time.military}</Text>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Days Grid */}
        <ScrollView
          ref={scrollViewRef}
          showsVerticalScrollIndicator={false}
          scrollEventThrottle={16}
          onScroll={(event) => {
            // Sync scroll with time column
            if (timeScrollRef.current) {
              timeScrollRef.current.scrollTo({
                y: event.nativeEvent.contentOffset.y,
                animated: false,
              });
            }
          }}>
          <View className="relative flex-row" style={{ height: timeSlots.length * HOUR_HEIGHT }}>
            {/* Current Time Indicator Line */}
            {(() => {
              const now = new Date();
              const todayColumn = weekDays.find((day) => day.isToday);
              if (todayColumn && now.getHours() >= 6 && now.getHours() <= 23) {
                const timePosition = getCurrentTimePosition();

                return (
                  <View
                    className="absolute z-20 bg-red-500"
                    style={{
                      top: timePosition,
                      left: 0,
                      right: 0,
                      height: 2,
                      shadowColor: '#ef4444',
                      shadowOffset: { width: 0, height: 1 },
                      shadowOpacity: 0.5,
                      shadowRadius: 2,
                    }}>
                    {/* Current time dot */}
                    <View className="absolute -left-1.5 -top-1.5 h-3 w-3 rounded-full border-2 border-white bg-red-500 shadow-lg" />

                    {/* Current time label */}
                    <View className="absolute -top-6 left-2 rounded-md bg-red-500 px-2 py-1">
                      <Text className="text-xs font-medium text-white">
                        {now.toLocaleTimeString('en-US', {
                          hour: '2-digit',
                          minute: '2-digit',
                          hour12: false,
                        })}
                      </Text>
                    </View>
                  </View>
                );
              }
              return null;
            })()}

            {/* Day Columns */}
            {weekDays.map((day, dayIndex) => (
              <View
                key={dayIndex}
                style={{ width: dayWidth }}
                className="relative border-r border-border">
                {/* Hour grid lines */}
                {timeSlots.map((time, timeIndex) => (
                  <Pressable
                    key={`${dayIndex}-${timeIndex}`}
                    onPress={() => {
                      console.log('Press::Empty cell');
                      setIsModalBookingVisible(true);
                    }}>
                    <View
                      key={`${dayIndex}-${timeIndex}`}
                      style={{ height: HOUR_HEIGHT }}
                      className="border-b border-border/50"
                    />
                  </Pressable>
                ))}

                {/* Events for this day */}
                {renderEvents(day.date)}

                {/* Today column highlight */}
                {day.isToday && (
                  <View className="pointer-events-none absolute inset-0 bg-primary/5" />
                )}
              </View>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Bottom Status Bar */}
      <View className="flex-row items-center justify-between border-t border-border bg-card px-4 py-2">
        <Text className="text-xs text-muted-foreground">
          Current Time: {currentTime.toLocaleTimeString()}
        </Text>
        <View className="flex-row items-center space-x-4">
          <Button
            variant={autoScroll ? 'default' : 'secondary'}
            size="sm"
            onPress={toggleAutoScroll}>
            <Text className="text-white">Auto Scroll: {autoScroll ? 'ON' : 'OFF'}</Text>
          </Button>
          <Text className="text-xs text-muted-foreground">
            Week of {weekDays[0].date.toLocaleDateString()}
          </Text>
        </View>
      </View>

      {/* Debug Info - Remove in production */}
      <View className="absolute right-4 top-20 rounded bg-black/80 px-2 py-1">
        <Text className="text-xs text-white">
          Debug: {currentTime.getHours()}:{currentTime.getMinutes().toString().padStart(2, '0')}
        </Text>
        <Text className="text-xs text-white">
          Position: {getCurrentTimePosition().toFixed(0)}px
        </Text>
      </View>

      {/* Booking Modal */}
      <Modal
        animationType="fade"
        visible={isModalBookingVisible}
        backdropColor={'rgba(0, 0, 0, 0.5)'}
        // transparent={true}
      >
        <View className="items-center px-4">
          <ScrollView className="w-[50%] rounded-md bg-white">
            <View className="gap-4 px-8 py-8">
              {/* Header Block */}
              <View className="">
                <Button
                  className="h-[20px] w-[20px] bg-transparent"
                  onPress={() => {
                    setIsModalBookingVisible(false);
                  }}>
                  <X className="size-5 bg-sky-400" color={'#38bdf8'} />
                </Button>
                <View className="w-full flex-row justify-between">
                  <TextInput
                    placeholder="Add Title"
                    className="!h-20 flex-1 border-b-2 border-gray-500/50 px-4 text-center text-5xl font-semibold"
                  />
                </View>
              </View>

              {/* Content Block */}
              <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                <View className="mt-4 gap-10">
                  <View className="">
                    <Text className="text-xl font-semibold text-gray-500/80">Email</Text>
                    <View className="w-full flex-row justify-between gap-2">
                      <TextInput className="!h-12 flex-1 border-b-2 border-gray-500/50 bg-gray-100 px-4 text-xl font-semibold" />
                    </View>
                  </View>

                  <View className="">
                    <View className="flex-row items-center gap-2">
                      <Calendar className="size-8 font-bold" />
                      <Text className="text-xl font-semibold text-gray-500">Date</Text>
                    </View>
                    <View className="w-full flex-row justify-between gap-2">
                      <TextInput className="!h-12 flex-1 border-b-2 border-gray-500/50 bg-gray-100 px-4 text-xl font-semibold" />
                    </View>
                  </View>
                  <View className="">
                    <View className="flex-row items-center gap-2">
                      <Clock className="size-8 font-bold" />
                      <Text className="text-xl font-semibold text-gray-500">Time Start ~ End</Text>
                    </View>
                    <View className="w-full flex-row justify-between gap-2">
                      <TextInput
                        value="18:00"
                        className="!h-18 flex-1 border-b-2 border-gray-500/50 bg-gray-100 p-4 text-5xl font-semibold"
                      />
                      <TextInput
                        value="19:00"
                        className="!h-18 flex-1 border-b-2 border-gray-500/50 bg-gray-100 p-4 text-5xl font-semibold"
                      />
                    </View>
                  </View>

                  <View className="">
                    <ScrollView className="gap-3" horizontal>
                      {arrayDuration.map((item, index) => (
                        <Pressable
                          key={index}
                          className="mr-2 rounded-full border-2 border-green-500 bg-green-300/30 px-3 py-1">
                          <Text className="text-2xl text-gray-700">{item.label}</Text>
                        </Pressable>
                      ))}
                    </ScrollView>
                  </View>

                  <View>
                    <Button className="!h-16 !p-2 leading-4">
                      <Text className="text-3xl font-bold text-white">Book now</Text>
                    </Button>
                  </View>
                </View>
              </KeyboardAvoidingView>
            </View>
          </ScrollView>
        </View>
      </Modal>

      {/* View Detial Timeline Modal */}
      <Modal
        animationType="fade"
        visible={isModalTLDetailVisible}
        backdropColor={'rgba(0, 0, 0, 0.5)'}
        // transparent={true}
      >
        <View className="items-center justify-center px-4">
          <ScrollView className="w-[50%] rounded-md bg-white">
            <View className="gap-4 px-8 py-8">
              {/* Header Block */}
              <View className="">
                <Button
                  className="h-[20px] w-[20px] bg-transparent"
                  onPress={() => {
                    setIsModalTLDetailVisible(false);
                  }}>
                  <X className="size-5 bg-sky-400" color={'#38bdf8'} />
                </Button>
                <View className="w-full flex-row justify-between">
                  <Text className="flex-1 border-gray-500/50 px-4 text-center text-4xl font-semibold">
                    [SS26] Discuss about new project
                  </Text>
                </View>
              </View>

              {/* Content Block */}
              <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
                <View className="mt-4 gap-2">
                  <View className="flex-row">
                    <View className="flex-row items-center gap-2">
                      <MailOpen className="size-8 font-bold" />
                      <Text className="text-xl font-semibold text-gray-500"></Text>
                    </View>
                    <View className="w-full flex-row justify-between gap-2">
                      <Text className="px-4 text-xl font-semibold">pham.huynh@hsvina.com</Text>
                    </View>
                  </View>

                  <View className="flex-row">
                    <View className="flex-row items-center gap-2">
                      <Calendar className="size-8 font-bold" />
                      <Text className="text-xl font-semibold text-gray-500"></Text>
                    </View>
                    <View className="w-full flex-row justify-between gap-2">
                      <Text className="px-4 text-xl font-semibold">2025-08-25</Text>
                    </View>
                  </View>
                  <View className="flex-row">
                    <View className="flex-row items-center gap-2">
                      <Clock className="size-8 font-bold" />
                      <Text className="text-xl font-semibold text-gray-500"></Text>
                    </View>
                    <View className="w-full flex-row gap-2">
                      <Text className="px-4 text-3xl font-bold">19:30</Text>
                      <Text className="px-4 text-3xl font-bold">-</Text>
                      <Text className="px-4 text-3xl font-bold">20:30</Text>
                    </View>
                  </View>

                  <View className='mt-2 flex-row gap-4'>
                    <View className="border border-green-500 bg-green-200/50 flex-row items-center py-2 px-4 rounded-md gap-2">
                      <Pencil className="size-8" color={'#22c55e'} />
                      {/* <Text className="text-3xl font-semibold text-green-500">Edit</Text> */}
                    </View>

                    <View className="border border-red-500 bg-red-200/50 flex-row items-center py-2 px-4 rounded-md gap-2 box-border inset-shadow-sm">
                      <Trash2 className="size-8" color={'#ef4444'} />
                      {/* <Text className="text-3xl font-semibold text-red-500">Delete</Text> */}
                    </View>

                  </View>
                </View>
              </KeyboardAvoidingView>
            </View>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
};

export default TimelineScreen;
