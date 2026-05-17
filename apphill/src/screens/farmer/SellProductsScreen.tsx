import React, { useState } from 'react';
import { ScrollView, Text, StyleSheet, View, Alert, StatusBar, TouchableOpacity, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Feather';
import colors from '../../theme/colors';
import spacing from '../../theme/spacing';
import AppCard from '../../components/AppCard';
import InputField from '../../components/InputField';

const CATEGORIES = ['Vegetable', 'Fruits', 'Greens', 'Flowers'];

export default function SellProductsScreen() {
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [form, setForm] = useState({
    productName: '',
    category: '',
    quantity: '',
    price: '',
    location: '',
    description: '',
  });

  const updateField = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleUpload = () => {
    const required = ['productName', 'category', 'quantity', 'price', 'location'];
    const missing = required.some(key => !form[key]);

    if (missing) {
      Alert.alert('Missing Information', 'Please fill all required fields marked with *');
      return;
    }

    Alert.alert('Success ✅', 'Your product listing has been created and is now live on the marketplace.');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Sell Your Produce</Text>
          <Text style={styles.subtitle}>
            Reach thousands of customers by listing your farm-fresh items.
          </Text>
        </View>

        <AppCard style={styles.formCard}>
          <InputField
            label="Product Name *"
            placeholder="e.g. Ooty Carrots"
            value={form.productName}
            onChangeText={value => updateField('productName', value)}
          />
          <View style={styles.row}>
            <View style={styles.colLeft}>
              <View style={styles.dropdownWrapper}>
                <Text style={styles.label}>Category *</Text>
                <TouchableOpacity 
                  style={styles.inputContainer} 
                  onPress={() => setShowCategoryModal(true)}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.inputText, !form.category && styles.placeholderText]}>
                    {form.category || 'Select'}
                  </Text>
                  <Icon name="chevron-down" size={18} color={colors.textSecondary} />
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.colRight}>
              <InputField
                label="Stock (kg) *"
                placeholder="500"
                keyboardType="numeric"
                value={form.quantity}
                onChangeText={value => updateField('quantity', value)}
              />
            </View>
          </View>

          <InputField
            label="Price per kg (₹) *"
            placeholder="e.g. 45"
            keyboardType="numeric"
            value={form.price}
            onChangeText={value => updateField('price', value)}
          />
          <InputField
            label="Farm Location *"
            placeholder="e.g. Pollachi, Tamil Nadu"
            value={form.location}
            onChangeText={value => updateField('location', value)}
          />
          <InputField
            label="Additional Details"
            placeholder="e.g. Organic, freshly harvested"
            multiline
            value={form.description}
            onChangeText={value => updateField('description', value)}
          />

          <TouchableOpacity style={styles.uploadBtn} onPress={handleUpload} activeOpacity={0.8}>
            <Text style={styles.uploadBtnText}>Publish Listing</Text>
          </TouchableOpacity>
        </AppCard>
      </ScrollView>

      <Modal
        visible={showCategoryModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowCategoryModal(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1} 
          onPress={() => setShowCategoryModal(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Category</Text>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={styles.modalOption}
                onPress={() => {
                  updateField('category', cat);
                  setShowCategoryModal(false);
                }}
              >
                <Text style={[
                  styles.modalOptionText,
                  form.category === cat && styles.modalOptionTextSelected
                ]}>
                  {cat}
                </Text>
                {form.category === cat && <Icon name="check" size={20} color={colors.primary} />}
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: colors.background 
  },
  content: { 
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: 120 
  },
  header: {
    marginBottom: spacing.xl,
  },
  title: { 
    fontSize: 28,
    fontWeight: '900',
    color: colors.text,
    letterSpacing: -0.5,
  },
  subtitle: { 
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
    fontWeight: '500',
  },
  formCard: {
    padding: spacing.xl,
  },
  row: {
    flexDirection: 'row',
  },
  colLeft: { flex: 1, marginRight: 8 },
  colRight: { flex: 1, marginLeft: 8 },
  uploadBtn: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.md,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  uploadBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
  },
  dropdownWrapper: {
    marginBottom: spacing.md,
    width: '100%',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: spacing.xs,
    marginLeft: 2,
  },
  inputContainer: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    justifyContent: 'space-between',
  },
  inputText: {
    flex: 1,
    color: colors.text,
    fontSize: 15,
    fontWeight: '500',
  },
  placeholderText: {
    color: '#9CA3AF',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  modalContent: {
    width: '100%',
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  modalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  modalOptionText: {
    fontSize: 16,
    color: colors.text,
    fontWeight: '500',
  },
  modalOptionTextSelected: {
    color: colors.primary,
    fontWeight: '700',
  },
});