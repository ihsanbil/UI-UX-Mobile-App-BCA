import { Tabs, useRouter, usePathname } from 'expo-router';
import { Colors } from '../../src/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, StyleSheet, TouchableOpacity, Pressable, Platform, Image } from 'react-native';

// ========================== LAYOUT COMPONENT ==========================
export default function TabLayout() {
  const router = useRouter();
  const pathname = usePathname();

  const navigateTo = (route: string) => {
    router.push(route as any);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#0066AE' }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: { display: 'none' }, 
        }}>
        <Tabs.Screen name="home" options={{ title: 'Beranda' }} />
        <Tabs.Screen name="activity" options={{ title: 'Aktivitas' }} />
        <Tabs.Screen name="qris_center" options={{ title: '', href: null }} />
        <Tabs.Screen name="foryou" options={{ title: 'Untukmu' }} />
        <Tabs.Screen name="account" options={{ title: 'Akun Saya' }} />
        <Tabs.Screen name="index" options={{ href: null }} />
        <Tabs.Screen name="explore" options={{ href: null }} />
      </Tabs>

      {/* ======================= CUSTOM FLOATING UI ======================= */}
      <View style={uiStyles.bottomNavContainer} pointerEvents="box-none">
        
        {/* 2. Tab Bar */}
        <View style={uiStyles.tabBarBase}>
          <TabItem icon="home" label="Beranda" active={pathname === '/home'} onPress={() => navigateTo('/home')} />
          <TabItem icon="document-text" label="Aktivitas" active={pathname === '/activity'} onPress={() => navigateTo('/activity')} />
          <View style={{ width: 60 }} />
          <TabItem icon="information-circle" label="Untukmu" active={pathname === '/foryou'} onPress={() => navigateTo('/foryou')} />
          <TabItem icon="person" label="Akun Saya" active={pathname === '/account'} onPress={() => navigateTo('/account')} />
        </View>

        {/* 3. Scanner */}
        <View style={uiStyles.scannerWrapper} pointerEvents="box-none">
          <TouchableOpacity style={uiStyles.scannerOuter} activeOpacity={0.8}>
            <View style={uiStyles.scannerInner}>
              <Image 
                source={require('../../assets/images/QRIS.png')} 
                style={{ width: 30, height: 30, transform: [{ rotate: '-45deg' }] }} 
                resizeMode="contain"
              />
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

function TabItem({ icon, label, active, onPress }: { icon: any; label: string; active?: boolean; onPress?: () => void }) {
  const color = '#FFFFFF';
  return (
    <TouchableOpacity style={uiStyles.tabItem} activeOpacity={0.7} onPress={onPress}>
      <Ionicons name={active ? (icon as any) : (`${icon}-outline` as any)} size={24} color={color} />
      <Text style={[uiStyles.tabLabel, active && { fontWeight: '800' }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const uiStyles = StyleSheet.create({
  bottomNavContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
    zIndex: 1000,
  },
  tabBarBase: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
    backgroundColor: '#0066AE',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingBottom: 10,
    zIndex: 10,
    overflow: 'hidden',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    color: '#FFFFFF',
    fontSize: 10,
    marginTop: 2,
  },
  scannerWrapper: {
    position: 'absolute',
    bottom: 25,
    width: '100%',
    alignItems: 'center',
    zIndex: 20,
  },
  scannerOuter: {
    backgroundColor: '#B8D9F0',
    width: 60,
    height: 60,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    transform: [{ rotate: '45deg' }], // Membuat bentuk diamond
  },
  scannerInner: {
    backgroundColor: '#0066AE',
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
