import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CaretDownIcon from '../assets/CaretDown.svg';
import SearchIcon from '../assets/Frame237.svg';

const TEXT_MUTED = '#434343';
const BTN_PRIMARY = '#2079C0';
const BTN_CANCEL_BG = '#E0F1FF';
const BORDER_DEFAULT = '#D1D5DB';
const ROW_DIVIDER = '#E5E7EB';

const LANGUAGE_OPTIONS = [
  'ფრანგული',
  'იაპონური',
  'ქართული',
  'ინგლისური',
  'არაბული',
  'ნიდერლანდური',
  'ბერძნული',
  'შვედური',
  'გერმანული',
  'ესპანური',
  'იტალიური',
  'პორტუგალიური',
];

const SPEAKER_OPTIONS = ['მოსაუბრის გამოყოფა', 'მოსაუბრის არ გამოყოფა'];
const STT_OPTIONS = ['STT1', 'STT2', 'STT3'];
const MIC_OPTIONS = ['მიკროფონი', 'სისტემის ხმა'];

type DropdownSection = 'language' | 'speaker' | 'stt' | 'mic';

type SettingsBottomSheetProps = {
  visible: boolean;
  onClose: () => void;
};

export function SettingsBottomSheet({ visible, onClose }: SettingsBottomSheetProps) {
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const [language, setLanguage] = useState('ქართული');
  const [speakerMode, setSpeakerMode] = useState('მოსაუბრის გამოყოფა');
  const [sttModel, setSttModel] = useState('STT1');
  const [micSource, setMicSource] = useState('მიკროფონი');
  const [punctuation, setPunctuation] = useState(true);
  const [autocorrect, setAutocorrect] = useState(false);

  const [openSection, setOpenSection] = useState<DropdownSection | null>(null);
  const [languageSearch, setLanguageSearch] = useState('');

  useEffect(() => {
    if (openSection !== 'language') {
      setLanguageSearch('');
    }
  }, [openSection]);

  const toggleSection = useCallback((id: DropdownSection) => {
    setOpenSection(prev => (prev === id ? null : id));
  }, []);

  const filteredLanguages = useMemo(() => {
    const q = languageSearch.trim();
    if (!q) {
      return LANGUAGE_OPTIONS;
    }
    return LANGUAGE_OPTIONS.filter(opt => opt.includes(q));
  }, [languageSearch]);

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.modalRoot}>
        <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="დახურვა" />

        <View
          style={[
            styles.sheet,
            { paddingBottom: Math.max(insets.bottom, 16), maxHeight: windowHeight * 0.92 },
          ]}
        >
          <ExpandableDropdown
            value={language}
            open={openSection === 'language'}
            onToggle={() => toggleSection('language')}
            onSelect={v => {
              setLanguage(v);
              setOpenSection(null);
            }}
            showSearch
            searchQuery={languageSearch}
            onSearchChange={setLanguageSearch}
            options={filteredLanguages}
            overlayMaxHeight={Math.min(220, windowHeight * 0.28)}
          />
          <ExpandableDropdown
            value={speakerMode}
            open={openSection === 'speaker'}
            onToggle={() => toggleSection('speaker')}
            onSelect={v => {
              setSpeakerMode(v);
              setOpenSection(null);
            }}
            options={SPEAKER_OPTIONS}
            overlayMaxHeight={Math.min(220, windowHeight * 0.28)}
          />
          <ExpandableDropdown
            value={sttModel}
            open={openSection === 'stt'}
            onToggle={() => toggleSection('stt')}
            onSelect={v => {
              setSttModel(v);
              setOpenSection(null);
            }}
            options={STT_OPTIONS}
            overlayMaxHeight={Math.min(220, windowHeight * 0.28)}
          />
          <ExpandableDropdown
            value={micSource}
            open={openSection === 'mic'}
            onToggle={() => toggleSection('mic')}
            onSelect={v => {
              setMicSource(v);
              setOpenSection(null);
            }}
            options={MIC_OPTIONS}
            overlayMaxHeight={Math.min(220, windowHeight * 0.28)}
          />

          <View style={styles.checkboxRow}>
              <View style={styles.checkboxColumn}>
                <CheckboxOption
                  label="პუნქტუაცია"
                  checked={punctuation}
                  onToggle={() => setPunctuation(v => !v)}
                />
              </View>
              <View style={styles.checkboxColumn}>
                <CheckboxOption
                  label="ავტოკორექტი"
                  checked={autocorrect}
                  onToggle={() => setAutocorrect(v => !v)}
                />
              </View>
            </View>
            <View style={styles.buttonRow}>
              <Pressable
                style={({ pressed }) => [styles.btnCancel, styles.btnInRow, pressed && styles.btnPressed]}
                onPress={onClose}
              >
                <Text style={styles.btnCancelText}>გაუქმება</Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => [styles.btnSave, styles.btnInRow, pressed && styles.btnPressed]}
                onPress={onClose}
              >
                <Text style={styles.btnSaveText}>დამახსოვრება</Text>
              </Pressable>
            </View>
        </View>
      </View>
    </Modal>
  );
}

type ExpandableDropdownProps = {
  value: string;
  open: boolean;
  onToggle: () => void;
  onSelect: (value: string) => void;
  options: string[];
  showSearch?: boolean;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  overlayMaxHeight?: number;
};

function ExpandableDropdown({
  value,
  open,
  onToggle,
  onSelect,
  options,
  showSearch,
  searchQuery,
  onSearchChange,
  overlayMaxHeight = 220,
}: ExpandableDropdownProps) {
  return (
    <View
      style={[
        styles.dropdownWrap,
        open && styles.dropdownWrapOpen,
        open && styles.dropdownWrapElevated,
      ]}
    >
      <Pressable
        style={[styles.dropdownHeader, open && styles.dropdownHeaderOpen]}
        onPress={onToggle}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
      >
        <Text style={styles.dropdownText} numberOfLines={1} ellipsizeMode="tail">
          {value}
        </Text>
        <View style={[styles.caretWrap, open && styles.caretWrapOpen]}>
          <CaretDownIcon width={14} height={14} />
        </View>
      </Pressable>
      {open && (
        <View style={[styles.dropdownBodyOverlay, { maxHeight: overlayMaxHeight }]}>
          {showSearch && onSearchChange !== undefined && (
            <View style={styles.searchRow}>
              <SearchIcon width={12} height={12} style={styles.searchIcon} />
              <TextInput
                value={searchQuery}
                onChangeText={onSearchChange}
                placeholder="ძიება"
                placeholderTextColor="#9CA3AF"
                style={styles.searchInput}
                autoCorrect={false}
              />
            </View>
          )}
          <ScrollView
            style={{ maxHeight: Math.max(88, overlayMaxHeight - (showSearch ? 68 : 0)) }}
            nestedScrollEnabled
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator
          >
            {options.length === 0 ? (
              <View style={styles.optionEmpty}>
                <Text style={styles.optionEmptyText}>შედეგი არ მოიძებნა</Text>
              </View>
            ) : (
              options.map((opt, index) => (
                <Pressable
                  key={`${opt}-${index}`}
                  style={[
                    styles.optionRow,
                    index < options.length - 1 && styles.optionRowBorder,
                  ]}
                  onPress={() => onSelect(opt)}
                >
                  <Text style={[styles.optionText, value === opt && styles.optionTextSelected]} numberOfLines={2}>
                    {opt}
                  </Text>
                </Pressable>
              ))
            )}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

function CheckboxOption({
  label,
  checked,
  onToggle,
}: {
  label: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <Pressable
      style={styles.checkboxItem}
      onPress={onToggle}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
    >
      <View style={[styles.checkboxOuter, checked && styles.checkboxOuterChecked]}>
        {checked ? <Text style={styles.checkmark}>✓</Text> : null}
      </View>
      <Text style={styles.checkboxLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingHorizontal: 16,
    paddingTop: 38,
    overflow: 'visible',
  },
  dropdownWrap: {
    marginBottom: 10,
    position: 'relative',
    zIndex: 1,
    borderWidth: 1,
    borderColor: BORDER_DEFAULT,
    borderRadius: 8,
    overflow: 'visible',
    backgroundColor: '#FFFFFF',
  },
  dropdownWrapOpen: {
    borderColor: BTN_PRIMARY,
    borderBottomWidth: 0,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    overflow: 'visible',
  },
  dropdownWrapElevated: {
    zIndex: 40,
  },
  dropdownHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 12,
    minHeight: 48,
    width: '100%',
  },
  dropdownHeaderOpen: {
    borderBottomWidth: 0,
  },
  caretWrap: {
    transform: [{ rotate: '0deg' }],
  },
  caretWrapOpen: {
    transform: [{ rotate: '180deg' }],
  },
  dropdownBodyOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '100%',
    zIndex: 50,
    marginTop: -1,
    backgroundColor: '#FFFFFF',
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: BTN_PRIMARY,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    paddingBottom: 4,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 12,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 8,
    marginTop: 8,
    marginBottom: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: BORDER_DEFAULT,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    padding: 0,
    fontFamily: 'BPGNinoMtavruli',
    fontSize: 14,
    fontWeight: '600',
    color: TEXT_MUTED,
    minHeight: 20,
  },
  optionRow: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  optionRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: ROW_DIVIDER,
  },
  optionText: {
    fontFamily: 'BPGNinoMtavruli',
    fontSize: 14,
    fontWeight: '600',
    color: TEXT_MUTED,
  },
  optionTextSelected: {
    color: BTN_PRIMARY,
  },
  optionEmpty: {
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  optionEmptyText: {
    fontFamily: 'BPGNinoMtavruli',
    fontSize: 13,
    fontWeight: '600',
    color: '#9CA3AF',
  },
  dropdownText: {
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 0,
    fontFamily: 'BPGNinoMtavruli',
    fontSize: 14,
    fontWeight: '600',
    marginRight: 8,
    color: TEXT_MUTED,
  },
  checkboxRow: {
    flexDirection: 'row',
    marginVertical: 25,
    gap: 12,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  checkboxColumn: {
    flex: 1,
    alignItems: 'flex-start',
  },
  btnInRow: {
    flex: 1,
  },
  checkboxItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  checkboxOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#9CA3AF',
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxOuterChecked: {
    borderColor: BTN_PRIMARY,
    backgroundColor: BTN_PRIMARY,
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  checkboxLabel: {
    fontFamily: 'BPGNinoMtavruli',
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 17,
    color: '#000000',
  },
  btnCancel: {
    backgroundColor: BTN_CANCEL_BG,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnSave: {
    backgroundColor: BTN_PRIMARY,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnPressed: {
    opacity: 0.88,
  },
  btnCancelText: {
    fontFamily: 'BPGNinoMtavruli',
    fontSize: 15,
    fontWeight: '700',
    color: BTN_PRIMARY,
  },
  btnSaveText: {
    fontFamily: 'BPGNinoMtavruli',
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
