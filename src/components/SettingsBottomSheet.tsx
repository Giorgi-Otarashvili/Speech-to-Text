import React, { useCallback, useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CaretDownIcon from '../assets/CaretDown.svg';

const TEXT_MUTED = '#434343';
const BTN_PRIMARY = '#2079C0';
const BTN_CANCEL_BG = '#E0F1FF';

type SettingsBottomSheetProps = {
  visible: boolean;
  onClose: () => void;
};

export function SettingsBottomSheet({ visible, onClose }: SettingsBottomSheetProps) {
  const insets = useSafeAreaInsets();
  const [language, setLanguage] = useState('ქართული');
  const [speakerMode, setSpeakerMode] = useState('მოსაუბრის გამოყოფა');
  const [sttModel, setSttModel] = useState('STT1');
  const [micSource, setMicSource] = useState('მიკროფონი');
  const [punctuation, setPunctuation] = useState(true);
  const [autocorrect, setAutocorrect] = useState(false);

  const cycle = useCallback((current: string, options: string[], setter: (v: string) => void) => {
    const i = options.indexOf(current);
    setter(options[(i + 1) % options.length]);
  }, []);

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.modalRoot}>
        <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="დახურვა" />

        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 16) }]}>
          <DropdownRow
            label={language}
            onPress={() =>
              cycle(language, ['ქართული', 'English'], setLanguage)
            }
          />
          <DropdownRow
            label={speakerMode}
            onPress={() =>
              cycle(speakerMode, ['მოსაუბრის გამოყოფა', 'სტანდარტული'], setSpeakerMode)
            }
          />
          <DropdownRow
            label={sttModel}
            onPress={() => cycle(sttModel, ['STT1', 'STT2'], setSttModel)}
          />
          <DropdownRow
            label={micSource}
            onPress={() =>
              cycle(micSource, ['მიკროფონი', 'სისტემური'], setMicSource)
            }
          />

          <>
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
          </>
        </View>
      </View>
    </Modal>
  );
}

function DropdownRow({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable style={styles.dropdown} onPress={onPress}>
      <Text style={styles.dropdownText} numberOfLines={1}>
        {label}
      </Text>
      <CaretDownIcon width={14} height={14} />
    </Pressable>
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
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 10,
  },
  dropdownText: {
    flex: 1,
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
