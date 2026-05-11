import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, useWindowDimensions } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// ========================== COMPONENT: ACCOUNT CARD ==========================
const AccountItem = ({ name, number, balance, currency, isVisible }: { 
  name: string; 
  number: string; 
  balance: string; 
  currency: string;
  isVisible: boolean;
}) => (
  <View style={styles.accountItem}>
    <Text style={styles.accountName}>{name}</Text>
    <View style={styles.numberRow}>
       <Text style={styles.accountNumber}>No. Rekening {number} </Text>
       <Ionicons name="copy-outline" size={16} color="#0066AE" />
    </View>

    <Text style={styles.saldoLabel}>Saldo Aktif</Text>
    <Text style={styles.saldoValue}>
      {currency} {isVisible ? balance : '● ● ● ● ● ● ● ●'}
    </Text>
    
    <View style={styles.itemFooter}>
      <Ionicons name="wallet-outline" size={16} color="#0066AE" />
      <Text style={styles.itemFooterText}>Lihat Mutasi & Info</Text>
    </View>
  </View>
);

// ========================== MAIN SCREEN ==============================
export default function AccountScreen() {
  const [isSaldoVisible, setIsSaldoVisible] = useState(false);
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      {/* Header Biru yang Mentok Atas Layar */}
      <View style={[styles.header, { paddingTop: insets.top + 16, paddingBottom: 35 }]}>
        <Text style={styles.headerTitle}>Akun Saya</Text>
      </View>

      {/* Top Tabs */}
      <View style={styles.tabBarContainer}>
        <TouchableOpacity style={[styles.tabItem, styles.tabActive]}>
          <Text style={[styles.tabText, styles.tabTextActive]}>Simpanan</Text>
          <View style={styles.activeIndicator} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Text style={styles.tabText}>Investasi</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Text style={styles.tabText}>Kredit</Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* OUTER WRAPPER: Lihat Semua Saldo */}
        <View style={styles.lihatSemuaContainer}>
          <View style={styles.lihatSemuaRow}>
            <Text style={styles.lihatSemuaText}>Lihat Semua Saldo</Text>
            <TouchableOpacity onPress={() => setIsSaldoVisible(!isSaldoVisible)}>
              <Ionicons name={isSaldoVisible ? "eye-outline" : "eye-off-outline"} size={22} color="#0066AE" />
            </TouchableOpacity>
          </View>
          
          {/* INNER WRAPPER: Rekening Tabungan */}
          <View style={styles.rekeningWrapper}>

          {/* Section: Rekening Tabungan */}
          <View style={styles.rekeningTabunganHeader}>
            <View style={styles.iconContainer}>
              <View style={styles.innerMask}>
                <Image 
                  source={require('../../assets/images/rtabungan.png')} 
                  style={styles.rtabunganIcon} 
                  resizeMode="contain"
                />
              </View>
            </View>
            <Text style={styles.rekeningTabunganTitle}>Rekening Tabungan</Text>
          </View>

          {/* List of Accounts */}
          <AccountItem 
            name="BCA DOLLAR - USD" 
            number="258 - 254 - 4841" 
            balance="1,100,705.09" 
            currency="USD"
            isVisible={isSaldoVisible}
          />

          <AccountItem
            name="TAHAPAN - IDR"
            number="891 - 027 - 6973"
            balance="57,807,550,325.73"
            currency="IDR"
            isVisible={isSaldoVisible}
          />
          <AccountItem 
            name="TAHAPAN XPRESI - IDR" 
            number="891 - 040 - 8659" 
            balance="207,703,629.78" 
            currency="IDR"
            isVisible={isSaldoVisible}
          />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FA', // Background abu-abu pucat agar border putihnya terlihat
  },
  header: {
    backgroundColor: '#0066AE',
    paddingHorizontal: 20,
    alignItems: 'flex-start',
    justifyContent: 'center',
    // paddingTop dan paddingBottom dikendalikan inline via insets
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  tabBarContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -20, // Menarik container ke atas agar menyatu menutupi area header biru
    paddingTop: 15, // Tambah padding top tab bar
    borderBottomWidth: 1,
    borderBottomColor: '#EFEFEF',
    zIndex: 10,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabActive: {
    // Styling tambahan jika perlu
  },
  tabText: {
    fontSize: 15,
    color: '#A0A0A0',
    fontWeight: '600',
  },
  tabTextActive: {
    color: '#0066AE',
    fontWeight: 'bold',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    width: '80%',
    height: 3,
    backgroundColor: '#0066AE',
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  scrollView: {
    flex: 1,
    marginTop: -10, // Agar sedikit overlap dengan tab bar rounded
  },
  scrollContent: {
    paddingTop: 10,
    paddingBottom: 120, // Ruang untuk tab bar bawah
  },
  lihatSemuaContainer: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EFEFEF',
    borderRadius: 16,
    marginHorizontal: 16,
    marginTop: 16,
    padding: 16,
  },
  rekeningWrapper: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginTop: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  lihatSemuaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  lihatSemuaText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#616161',
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginBottom: 16,
  },
  rekeningTabunganHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16, // Bundar sesuai ukuran baru
    backgroundColor: '#E4F1F9', 
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  innerMask: {
    width: 32,
    height: 32,
    borderRadius: 16, 
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rtabunganIcon: {
    width: 100, // Disesuaikan zoom-nya untuk 32px
    height: 100,
  },
  rekeningTabunganTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0066AE',
  },
  rekeningTabunganBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    marginTop: 6,
  },
  rekeningTabunganBadgeText: {
    color: '#005E9D',
    fontSize: 12,
    fontWeight: '700',
  },
  // Item Styles
  accountItem: {
    backgroundColor: '#F7FBFE', // Biru pucat spesifik sesuai request
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#EFEFEF', // Border tipis sesuai gambar
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  accountName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#005E9D',
    marginBottom: 2,
  },
  numberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  accountNumber: {
    fontSize: 13,
    color: '#616161',
    fontWeight: '500',
  },
  saldoLabel: {
    fontSize: 12,
    color: '#616161',
    marginBottom: 2,
  },
  saldoValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 16,
  },
  itemFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 0.5,
    borderTopColor: '#B4D2E5',
    paddingTop: 12,
  },
  itemFooterText: {
    fontSize: 13,
    color: '#0066AE',
    fontWeight: '700',
    marginLeft: 8,
  },
});
