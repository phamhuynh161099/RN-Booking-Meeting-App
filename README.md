// Cách 1: useLocalSearchParams (khuyến nghị)
const { id, name, type } = useLocalSearchParams();
// Cách 2: useGlobalSearchParams
const globalParams = useGlobalSearchParams();
console.log('ID:', id);
console.log('Name:', name);
console.log('Type:', type);
// Hoặc lấy từ globalParams
console.log('Global params:', globalParams);


router.navigate({
  pathname: '/(public)/room-screen/area-detail-screen',
  params: { 
    id: '123', 
    name: 'Living Room',
    type: 'bedroom' 
  }
});