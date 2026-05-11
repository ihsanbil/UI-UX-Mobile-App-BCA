import { View, Text, StyleSheet, Animated, Image, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';

export default function SplashScreen() {
  const router = useRouter();
  const [phase, setPhase] = useState(1);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim2 = useRef(new Animated.Value(0)).current;
  const { width } = useWindowDimensions();

  useEffect(() => {
    // Fade in splash 1
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();

    // Phase 1 -> Phase 2 Transition
    const timeout1 = setTimeout(() => {
      // Fade out splash 1
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        setPhase(2);
        // Fade in splash 2
        Animated.timing(fadeAnim2, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }).start();
      });
    }, 1500);

    // Phase 2 -> Login Transition
    const timeout2 = setTimeout(() => {
      router.replace('/login');
    }, 3500);

    return () => {
      clearTimeout(timeout1);
      clearTimeout(timeout2);
    };
  }, [router]);

  return (
    <View style={styles.container}>
      {phase === 1 ? (
        // ========== SPLASHSCREEN 1: Background gelap + Ikon myBCA ==========
        <Animated.View style={[styles.splash1Container, { opacity: fadeAnim }]}>
          <Image 
            source={require('../assets/images/splashscreen_rounded.png')} 
            style={styles.splash1Image} 
            resizeMode="contain"
          />
        </Animated.View>
      ) : (
        // ========== SPLASHSCREEN 2: Logo + Footer ==========
        <Animated.View style={[styles.splash2Container, { opacity: fadeAnim2 }]}>
          <View style={styles.splash2Content}>
            <Image 
              source={require('../assets/images/splashscreen2.png')} 
              style={styles.splash2Image} 
              resizeMode="contain"
            />
          </View>
          
          <View style={styles.footerContainer}>
            <Text style={styles.footerText}>
              BCA berizin dan diawasi oleh Otoritas Jasa Keuangan & Bank Indonesia
            </Text>
            <Text style={styles.footerText}>
              BCA merupakan peserta peminjaman LPS
            </Text>
          </View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  // ===== Splash 1 =====
  splash1Container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  splash1Image: {
    width: 100,
    height: 100,
    borderRadius: 22,
  },
  // ===== Splash 2 =====
  splash2Container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  splash2Content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  splash2Image: {
    width: 460,
    height: 240,
  },
  footerContainer: {
    paddingBottom: 40,
    paddingHorizontal: 30,
    alignItems: 'center',
  },
  footerText: {
    color: '#999999',
    fontSize: 9,
    textAlign: 'center',
    lineHeight: 16,
  },
});
