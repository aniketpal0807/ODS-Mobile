import { View, Text, Pressable, ScrollView, FlatList } from 'react-native' 
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router'
import Navbar from "@/src/components/Navbar"
import Intro from "@/src/components/Intro"
import JoinUs from "@/src/components/JoinUs"
import Footer from "@/src/components/Footer"
import ServiceGrid from "@/src/components/Servicesgrid"
import AllWorkerGrid from '../../components/AllWorkerGrid';

export default function Index() {

  const router = useRouter()

  const onContinue = ()=>{
    router.navigate("/login")
  }

  // 💡 मुख्य कंटेंट (जो स्क्रॉल नहीं होता) को Header कंपोनेंट में डाला गया
  const MainHeaderComponent = () => (
    <View className="bg-white ">
      
      <Intro/>
      
      {/* ⚠️ ServiceGrid (FlatList) को अब Header के अंदर नहीं होना चाहिए, 
          यह FlatList का मुख्य 'data' कंपोनेंट होगा। 
          लेकिन क्योंकि हम 'ServiceGrid' को एक अलग कंपोनेंट मान रहे हैं, 
          हम इसे सिर्फ़ दिखाएंगे और मुख्य FlatList को डेटा देंगे।
      */}
      <ServiceGrid/>
      <AllWorkerGrid/> 
      <JoinUs/>
    </View>
  );

  return (
  
    <SafeAreaView className="flex-1 bg-gray-500 "> 
        <Navbar/>
        <FlatList
            
            data={[]}
            renderItem={null} 
            
            
            ListHeaderComponent={MainHeaderComponent}
            

            

            showsVerticalScrollIndicator={false}
        />
    </SafeAreaView>
  )
}
