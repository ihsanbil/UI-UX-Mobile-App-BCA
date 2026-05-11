import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, Dimensions, useWindowDimensions } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const ServiceIcon = ({ source, label, size = 50 }: { source: any; label: string; size?: number }) => (
  <View style={styles.serviceItem}>
    <View style={styles.iconCircle}>
      <Image 
        source={source} 
        style={{ width: size, height: size }} 
        resizeMode="contain" 
      />
    </View>
    <Text style={styles.serviceLabel}>{label}</Text>
  </View>
);

// ========================== MAIN SCREEN ==============================
export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const router = useRouter();
  const [isSaldoVisible, setIsSaldoVisible] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.scrollContent}
        bounces={false}
      >
        {/* =================== HEADER BIRU =================== */}
        <View style={styles.blueBackgroundHeader}>
          <View style={styles.topRowIcons}>
            <Text style={styles.logoText}>my<Text style={styles.logoTextBold}>BCA</Text></Text>
            <View style={styles.rightIconsGroup}>
              <Ionicons name="headset-outline" size={24} color="#FFFFFF" style={styles.iconMargin} />
              <Ionicons name="settings-outline" size={24} color="#FFFFFF" style={styles.iconMargin} />
              <TouchableOpacity onPress={() => router.replace('/login')}>
                <Image 
                  source={require('../../assets/images/signsquere.png')} 
                  style={{ width: 26, height: 26 }} 
                  resizeMode="contain" 
                />
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.greetingText}>Halo, <Text style={styles.greetingName}>MIFTAHUL ABI SAPUTRA</Text></Text>

          {/* Kartu Saldo */}
          <View style={styles.saldoCardContainer}>
            <LinearGradient
              colors={['#8FF0CE', '#66D2FF']}
              start={{ x: 1, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={styles.saldoGradientTop}
            >
              <View style={styles.bcaIdBadge}>
                <Image 
                  source={require('../../assets/images/bcaid.png')} 
                  style={{ width: 20, height: 14, marginRight: 4 }} 
                  resizeMode="contain"
                />
                <Text style={styles.bcaIdText}>BCA ID </Text>
                <Ionicons name="chevron-forward" size={14} color="#FFFFFF" />
              </View>
              <View style={styles.rekeningContainer}>
                <Text style={styles.rekeningText}>Rekening : 891 - 027 - 6973 </Text>
                <Ionicons name="copy-outline" size={14} color="#FFFFFF" />
              </View>
            </LinearGradient>

            <View style={styles.saldoCardBottom}>
              <Text style={styles.saldoLabelText}>Saldo Aktif</Text>
              <View style={styles.saldoAmountRow}>
                <Text style={styles.saldoAmountText}>
                  IDR  {isSaldoVisible ? '57,807,550,325.73' : '● ● ● ● ● ●'}
                </Text>
                <TouchableOpacity onPress={() => setIsSaldoVisible(!isSaldoVisible)}>
                  <Ionicons name={isSaldoVisible ? 'eye-outline' : 'eye-off-outline'} size={22} color="#0066AE" />
                </TouchableOpacity>
              </View>
              <View style={styles.dividerLine} />
              <View style={styles.saldoCardFooter}>
                <TouchableOpacity style={styles.footerActionBtn}>
                  <Ionicons name="wallet-outline" size={16} color="#0066AE" />
                  <Text style={styles.footerActionText}>Mutasi Rekening</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerActionBtn}>
                  <Ionicons name="card-outline" size={16} color="#0066AE" />
                  <Text style={styles.footerActionText}>Rekening Lain</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* ======== KARTU 1: Banner Gebyar (Edge-to-Edge) ======== */}
        <View style={styles.bannerWrapper}>
          <LinearGradient
            colors={['#003b84', '#0d8fde']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.fullWidthBanner}
          >
            <Image
              source={require('../../assets/images/gebyar.png')}
              style={{ width: 110, height: 32, resizeMode: 'contain' }}
            />
            <View style={styles.bannerRightAction}>
              <Text style={styles.bannerRightText}>Menangkan di Sini</Text>
              <Ionicons name="chevron-forward" size={16} color="#FFFFFF" />
            </View>
          </LinearGradient>
        </View>

        {/* ======== KARTU 2: Menu Utama (Edge-to-Edge) ======== */}
        <View style={styles.whiteMenuBoard}>
          <View style={styles.menuUtamaHeader}>
            <Text style={styles.menuUtamaTitle}>Menu Utama</Text>
            <TouchableOpacity style={styles.aturButton}>
              <Image source={require('../../assets/images/atur.png')} style={{width: 14, height: 14}} resizeMode="contain" />
              <Text style={styles.aturText}>Atur</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.gridContainer}>
            <View style={styles.gridRow}>
              <ServiceIcon source={require('../../assets/images/transfer.png')} label={'Transfer'} size={90} />
              <ServiceIcon source={require('../../assets/images/bayar-dan-isi-ulang.png')} label={'Bayar & Isi\nUlang'} size={75} />
              <ServiceIcon source={require('../../assets/images/investasi.png')} label={'Welma'} size={90} />
              <ServiceIcon source={require('../../assets/images/Lifestyle.png')} label={'Lifestyle'} />
            </View>
            <View style={styles.gridRow}>
              <ServiceIcon source={require('../../assets/images/Flazz.png')} label={'Flazz'} />
              <ServiceIcon source={require('../../assets/images/cardless.png')} label={'Cardless'} />
              <ServiceIcon source={require('../../assets/images/produkperbankan.png')} label={'Produk\nPerbankan'} />
              <ServiceIcon source={require('../../assets/images/Proteksi.png')} label={'Proteksi'} />
            </View>
          </View>

          <View style={styles.paginationRow}>
            <Ionicons name="chevron-back" size={24} color="#0066AE" />
            <View style={styles.pageDotActive} />
            <View style={styles.pageDotInactive} />
            <Ionicons name="chevron-forward" size={24} color="#0066AE" />
          </View>

          {/* ======== NFC PAY PILL (NOW STUCK TO MENU) ======== */}
          <View style={styles.pillWrapper}>
            <View style={styles.floatingPill}>
              <View style={styles.pillLeft}>
                <View style={styles.nfcIconCircle}>
                  <Image 
                    source={require('../../assets/images/NFC.png')} 
                    style={{ width: 32, height: 32 }} 
                  />
                </View>
                <Text style={styles.pillLabel}>NFC PAY</Text>
              </View>
              
              <View style={styles.pillRight}>
                <Image 
                  source={require('../../assets/images/QrisTap.png')} 
                  style={{ width: 100, height: 32 }} 
                  resizeMode="contain"
                />
                <Ionicons name="chevron-forward" size={16} color="#0066AE" />
              </View>
            </View>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0066AE',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    alignItems: 'stretch',
    paddingHorizontal: 0,
  },
  blueBackgroundHeader: {
    backgroundColor: '#0066AE',
    paddingTop: 8,
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  topRowIcons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  logoText: {
    fontSize: 22,
    color: '#FFFFFF',
    fontStyle: 'italic',
    fontWeight: '600',
  },
  logoTextBold: {
    fontWeight: '900',
  },
  rightIconsGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconMargin: {
    marginRight: 10,
  },
  greetingText: {
    color: '#FFFFFF',
    fontSize: 13,
    marginBottom: 6,
  },
  greetingName: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  saldoCardContainer: {
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
  },
  saldoGradientTop: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  bcaIdBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#FFFFFF',
    borderWidth: 1,
    borderRadius: 15,
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginBottom: 6,
  },
  bcaIdText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
    marginHorizontal: 4,
  },
  rekeningContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rekeningText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  saldoCardBottom: {
    backgroundColor: '#D9EEF9',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  saldoLabelText: {
    color: '#616161',
    fontSize: 13,
    marginBottom: 5,
  },
  saldoAmountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  saldoAmountText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#616161',
  },
  dividerLine: {
    height: 1,
    backgroundColor: '#B4D2E5',
    marginBottom: 8,
  },
  saldoCardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
  },
  footerActionText: {
    color: '#0066AE',
    fontSize: 13,
    fontWeight: '700',
    marginLeft: 6,
  },
  bannerWrapper: {
    width: '100%',
    backgroundColor: '#0066AE',
    marginTop: 8,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    overflow: 'hidden',
  },
  fullWidthBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingBottom: 32,
    paddingHorizontal: 20,
  },
  bannerRightAction: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bannerRightText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 13,
    marginRight: 2,
  },
  whiteMenuBoard: {
    backgroundColor: '#EAEFF4',
    width: '100%',
    marginTop: -20,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 100, // Dikurangi karena sekarang ada pill di dalamnya
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    flex: 1,
  },
  menuUtamaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  menuUtamaTitle: {
    color: '#005E9D',
    fontSize: 18,
    fontWeight: '900',
  },
  aturButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  aturText: {
    color: '#0066AE',
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 4,
  },
  gridContainer: {
    marginBottom: 10,
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  serviceItem: {
    width: '24%',
    alignItems: 'center',
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E4F1F9', // Biru solid yang sangat lembut
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
    // Menambahkan bayangan yang lebih jelas
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
  },
  serviceLabel: {
    textAlign: 'center',
    fontSize: 12,
    color: '#005E9D',
    fontWeight: '700',
    lineHeight: 16,
  },
  paginationRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
  },
  pageDotActive: {
    width: 28,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#0066AE',
    marginHorizontal: 4,
  },
  pageDotInactive: {
    width: 28,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D1DEEB',
    marginHorizontal: 4,
  },
  // gaya untuk NFC Pill yang baru dipindah
  pillWrapper: {
    marginTop: 20,
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
  },
  floatingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 15,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
  },
  pillLeft: { flexDirection: 'row', alignItems: 'center' },
  pillRight: { flexDirection: 'row', alignItems: 'center' },
  pillLabel: { 
    color: '#0066AE', 
    fontSize: 13, 
    fontWeight: '900', 
    marginLeft: 4 
  },
  nfcIconCircle: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
});
