import { Button } from '@/components/ui/button';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ScrollView, View, Dimensions, TouchableOpacity, Text } from 'react-native';
// import { Card } from '~/components/ui/card';
// import { Button } from '~/components/ui/button';
// import { Text } from '~/components/ui/text';
// import { Badge } from '~/components/ui/badge';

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

const TIME_REFRESH = 1 * 1000;

const TimelineScreen: React.FC = () => {
  const scrollViewRef = useRef<ScrollView>(null);
  const timeScrollRef = useRef<ScrollView>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [viewDate, setViewDate] = useState(new Date());
  const [autoScroll, setAutoScroll] = useState<boolean>(false);

  // Screen dimensions
  const screenWidth = Dimensions.get('window').width;
  const dayWidth = Math.floor((screenWidth - 100) / 7); // 100px cho time column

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
    const diff = startOfWeek.getDate() - day; // First day is Sunday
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
      id: '1',
      title: 'Team Meeting',
      startTime: '13:19',
      endTime: '14:30',
      date: new Date().toDateString(),
      color: 'bg-blue-500',
    },
    {
      id: '2',
      title: 'Project Review',
      startTime: '15:00',
      endTime: '16:30',
      date: new Date().toDateString(),
      color: 'bg-green-500',
    },
    {
      id: '3',
      title: 'Project Release',
      startTime: '06:00',
      endTime: '12:30',
      date: new Date().toDateString(),
      color: 'bg-green-500',
    },
  ];

  // Auto scroll to current time
  const scrollToCurrentTime = useCallback(() => {
    if (!autoScroll) return;

    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    // Only scroll if current time is within business hours
    if (currentHour < 6 || currentHour > 23) return;

    // Find current time slot index
    const currentSlotIndex = timeSlots.findIndex((slot) => slot.hour === currentHour);

    if (currentSlotIndex >= 0 && timeScrollRef.current) {
      const scrollPosition = currentSlotIndex * 60 + currentMinute; // 60px per hour + minutes
      timeScrollRef.current.scrollTo({
        y: scrollPosition,
        animated: true,
      });
    }
  }, [autoScroll, timeSlots]);

  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      scrollToCurrentTime();
    }, TIME_REFRESH); // Update every minute

    // Initial scroll after component mount
    const initialScrollTimer = setTimeout(() => {
      scrollToCurrentTime();
    }, 500);

    return () => {
      clearInterval(timer);
      clearTimeout(initialScrollTimer);
    };
  }, [scrollToCurrentTime]);

  // Get current time position for red line indicator
  const getCurrentTimePosition = (): number => {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    const slotIndex = timeSlots.findIndex((slot) => slot.hour === currentHour);
    if (slotIndex >= 0) {
      return slotIndex * 60 + currentMinute;
    }
    return 0;
  };

  // Render event blocks
  const renderEvents = (dayDate: Date) => {
    const dayEvents = events.filter((event) => event.date === dayDate.toDateString());

    return dayEvents.map((event) => {
      const [startHour, startMinute] = event.startTime.split(':').map(Number);
      const [endHour, endMinute] = event.endTime.split(':').map(Number);

      const startSlotIndex = timeSlots.findIndex((slot) => slot.hour === startHour);
      const endSlotIndex = timeSlots.findIndex((slot) => slot.hour === endHour);

      if (startSlotIndex >= 0) {
        const top = startSlotIndex * 60 + startMinute;
        const height = (endSlotIndex - startSlotIndex) * 60 + (endMinute - startMinute);

        return (
          <TouchableOpacity
            key={event.id}
            className={`absolute ${event.color || 'bg-primary'} mx-1 rounded-md p-2 opacity-90`}
            style={{
              top: top,
              height: Math.max(height, 30),
              left: 4,
              right: 4,
            }}
            onPress={() => {
              // Handle event tap - navigate to detail or show modal
              console.log('Event tapped:', event.title);
            }}>
            <Text className="text-xs font-medium text-white" numberOfLines={1}>
              {event.title}
            </Text>
            <Text className="text-xs text-white opacity-90">{event.startTime}</Text>
          </TouchableOpacity>
        );
      }
      return null;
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
    setTimeout(() => scrollToCurrentTime(), 300);
  };

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="border-b border-border bg-card px-4 py-3">
        <View className="flex-row items-center justify-between">
          <Text className="text-lg font-bold text-foreground">HSV LOTUS / FACTORY 1 / 1F</Text>
          <View className="flex-row items-center space-x-2">
            <Button
              variant={autoScroll ? 'default' : 'ghost'}
              size="sm"
              onPress={() => setAutoScroll(!autoScroll)}>
              <Text>Auto Scroll</Text>
            </Button>
            <Button variant="ghost" size="sm" onPress={goToPreviousWeek}>
              <Text>-</Text>
            </Button>
            <Button variant="ghost" size="sm" onPress={goToToday}>
              <Text>Today</Text>
            </Button>
            <Button variant="ghost" size="sm" onPress={goToNextWeek}>
              <Text>-</Text>
            </Button>
          </View>
        </View>
      </View>

      {/* Week Header */}
      <View className="flex-row border-b border-border bg-card">
        {/* Empty space for time column */}
        <View style={{ width: 100 }} className="justify-center border-r border-border p-2">
          <Text className="text-center text-xs font-medium text-muted-foreground">Time</Text>
        </View>

        {/* Day headers */}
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
            scrollEventThrottle={16}
            // onScroll={(event) => {
            //   // Sync scroll with main content
            //   if (scrollViewRef.current) {
            //     scrollViewRef.current.scrollTo({
            //       y: event.nativeEvent.contentOffset.y,
            //       animated: false,
            //     });
            //   }
            // }}
          >
            <View style={{ height: timeSlots.length * 60 }}>
              {timeSlots.map((time, index) => (
                <View
                  key={time.hour}
                  style={{ height: 60 }}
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
          <View className="relative flex-row" style={{ height: timeSlots.length * 60 }}>
            {/* Current Time Indicator Line */}
            {(() => {
              const now = new Date();
              const todayColumn = weekDays.find((day) => day.isToday);
              if (todayColumn && now.getHours() >= 6 && now.getHours() <= 23) {
                return (
                  <View
                    className="absolute z-20 bg-red-500"
                    style={{
                      top: getCurrentTimePosition(),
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
                  <View
                    key={`${dayIndex}-${timeIndex}`}
                    style={{ height: 60 }}
                    className="border-b border-border/50"
                  />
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
          {/* <Badge variant={autoScroll ? 'default' : 'secondary'}>
            Auto Scroll: {autoScroll ? 'ON' : 'OFF'}
          </Badge> */}
          <Button variant={autoScroll ? 'default' : 'secondary'}>
            <Text>Auto Scroll: {autoScroll ? 'ON' : 'OFF'}</Text>
          </Button>
          <Text className="text-xs text-muted-foreground">
            Week of {weekDays[0].date.toLocaleDateString()}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default TimelineScreen;
