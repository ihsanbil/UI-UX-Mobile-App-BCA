import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, useWindowDimensions } from 'react-native';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const scrollRef = useRef<ScrollView>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const bannerWidth = width - 40; // width minus padding

  const banners = [
    require('../assets/images/event1.png'),
    require('../assets/images/event2.png'),
    require('../assets/images/event3.png'),
    require('../assets/images/event4.png'),
    require('../assets/images/event5.png'),
  ];

  // Auto-scroll carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % banners.length;
        scrollRef.current?.scrollTo({ x: next * bannerWidth, animated: true });
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = () => {
    router.replace('/(tabs)/home');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Dekorasi Ellipse Kanan Atas */}
      <View style={styles.ellipse} />

      {/* =================== HEADER =================== */}
      <View style={styles.headerTop}>
        <Text style={styles.logoText}>my<Text style={styles.logoTextBold}>BCA</Text></Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconCircle}>
            <Image 
              source={require('../assets/images/cs.png')} 
              style={{ width: 22, height: 22 }} 
              resizeMode="contain"
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.langToggle}>
            <Image 
              source={require('../assets/images/ID.png')} 
              style={{ width: 22, height: 14, marginRight: 4 }} 
              resizeMode="contain"
            />
            <Text style={styles.langText}>ID</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* =================== BANNER CAROUSEL =================== */}
      <View style={styles.bannerCard}>
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={16}
          onMomentumScrollEnd={(e) => {
            const index = Math.round(e.nativeEvent.contentOffset.x / (width - 40));
            setActiveIndex(index);
          }}
        >
          {banners.map((img, i) => (
            <Image key={i} source={img} style={[styles.bannerImage, { width: width - 40 }]} />
          ))}
        </ScrollView>
      </View>

      {/* =================== GREETING =================== */}
      <View style={styles.greetingSection}>
        <Text style={styles.greetingHello}>Halo,</Text>
        <Text style={styles.greetingName}>MIFTAHUL ABI SAPUTRA</Text>
        <Text style={styles.greetingAccount}>M*********7</Text>
      </View>

      {/* =================== CARD: QUICK ACTIONS =================== */}
      <View style={styles.quickActionsCard}>
        <View style={styles.quickActionsRow}>
          <View style={styles.quickActionItem}>
            <View style={styles.quickActionIcon}>
              <Image source={require('../assets/images/Flazz.png')} style={styles.quickActionImage} resizeMode="contain" />
            </View>
            <Text style={styles.quickActionText}>Flazz</Text>
          </View>
          <View style={styles.quickActionItem}>
            <View style={styles.quickActionIcon}>
              <Image source={require('../assets/images/NFC.png')} style={styles.quickActionImage} resizeMode="contain" />
            </View>
            <Text style={styles.quickActionText}>NFC Pay</Text>
          </View>
          <View style={styles.quickActionItem}>
            <View style={styles.quickActionIcon}>
              <Image source={require('../assets/images/QRIS.png')} style={styles.quickActionImage} resizeMode="contain" />
            </View>
            <Text style={styles.quickActionText}>scan QRIS</Text>
          </View>
          <View style={styles.quickActionItem}>
            <View style={styles.quickActionIcon}>
              <Image source={require('../assets/images/cardless.png')} style={styles.quickActionImage} resizeMode="contain" />
            </View>
            <Text style={styles.quickActionText}>Cardless</Text>
          </View>
        </View>

        {/* Atur Button */}
        <TouchableOpacity style={styles.aturButton}>
          <Image source={require('../assets/images/atur.png')} style={{ width: 16, height: 16, marginRight: 4 }} resizeMode="contain" />
          <Text style={styles.aturText}>Atur</Text>
        </TouchableOpacity>
      </View>

      {/* =================== LOGIN BUTTON =================== */}
      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginButtonText}>Masuk</Text>
      </TouchableOpacity>
      
      {/* =================== GANTI AKUN =================== */}
      <View style={styles.biometricContainer}>
        <Text style={styles.biometricText}>Ingin masuk dengan akun lain?</Text>
        <TouchableOpacity>
          <Text style={styles.gantiAkunText}>Ganti Akun</Text>
        </TouchableOpacity>
      </View>

      {/* Spacer */}
      <View style={{ flex: 1 }} />

      {/* =================== FOOTER =================== */}
      <TouchableOpacity style={styles.footer}>
        <Ionicons name="information-circle-outline" size={18} color="#005CB9" style={{ marginRight: 6 }} />
        <Text style={styles.footerText}>Tentang myBCA</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 14,
    position: 'relative',
    overflow: 'hidden',
  },
  ellipse: {
    position: 'absolute',
    width: 240,
    height: 170,
    right: -40,
    top: -50,
    backgroundColor: '#C8E3FF',
    borderRadius: 88,
    opacity: 0.6,
  },
  // ===== Header =====
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  logoText: {
    fontSize: 24,
    color: '#00AEEF',
    fontStyle: 'italic',
    fontWeight: '700',
  },
  logoTextBold: {
    color: '#0066AE',
    fontWeight: '900',
    fontStyle: 'normal',
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 36,
    height: 36,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  langToggle: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 18,
  },
  langText: {
    color: '#0066AE',
    fontWeight: '900',
    fontSize: 15,
  },
  // ===== Banner Card =====
  bannerCard: {
    borderRadius: 20,
    marginBottom: 16,
    overflow: 'hidden',
  },
  bannerImage: {
    height: 155,
    borderRadius: 20,
    resizeMode: 'cover',
  },
  // ===== Greeting =====
  greetingSection: {
    alignItems: 'center',
    marginBottom: 16,
  },
  greetingHello: {
    fontSize: 20,
    color: '#616161',
    fontWeight: '400',
    textAlign: 'center',
  },
  greetingName: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 2,
  },
  greetingAccount: {
    fontSize: 13,
    color: '#999999',
    fontWeight: '400',
    textAlign: 'center',
    marginTop: 2,
  },
  // ===== Quick Actions Card =====
  quickActionsCard: {
    backgroundColor: '#E8F0FA',
    borderRadius: 20,
    paddingHorizontal: 16,
    marginBottom: 20,
    alignItems: 'center',
    justifyContent: 'center',
    height: 155,
  },
  quickActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 12,
  },
  quickActionItem: {
    alignItems: 'center',
    width: '23%',
  },
  quickActionIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  quickActionImage: {
    width: 44,
    height: 44,
  },
  quickActionText: {
    fontSize: 11,
    color: '#0066AE',
    fontWeight: '700',
    textAlign: 'center',
  },
  aturButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 16,
  },
  aturText: {
    color: '#0066AE',
    fontWeight: '600',
    marginLeft: 4,
    fontSize: 12,
  },
  // ===== Login Button =====
  loginButton: {
    backgroundColor: '#005CB9', // Biru solid myBCA
    width: '100%',
    paddingVertical: 14, // Lebih elegan dan tidak terlalu tebal
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 16,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  // ===== Ganti Akun =====
  biometricContainer: {
    alignItems: 'center',
  },
  biometricText: {
    color: '#616161',
    fontSize: 13,
    marginBottom: 4,
  },
  gantiAkunText: {
    color: '#0066AE',
    fontWeight: '800',
    fontSize: 14,
  },
  // ===== Footer =====
  footer: {
    paddingBottom: 40,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    color: '#0066AE',
    fontWeight: '700',
    fontSize: 14,
  },
});
