import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { useState } from "react";
import { GlobalStyles } from "../../constants/styles";
import DateItemPicker from "react-native-ui-datepicker";
import dayjs from "dayjs";

function DateInput({ label, date, onchangeDate, style }) {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={[styles.inputContainer, style]}>
      <Text style={styles.label}>{label}</Text>

      <Pressable
        style={({ pressed }) => [styles.input, pressed && styles.pressed]}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.inputText}>
          {date ? dayjs(date).format("DD/MM/YYYY") : "YYYY-MM-DD"}
        </Text>
      </Pressable>

      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.calenderBox}>
            <DateItemPicker
              mode="single"
              date={date || dayjs()}
              onChange={(params) => {
                onchangeDate(params.date);
                setModalVisible(false);
              }}
              selectedBgColor={GlobalStyles.colors.primary500}
              headerButtonColor={GlobalStyles.colors.primary500}
            />
            <Pressable
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

export default DateInput;

const styles = StyleSheet.create({
  inputContainer: {
    marginHorizontal: 4,
    marginVertical: 8,
  },
  label: {
    fontSize: 15,
    color: GlobalStyles.colors.primary100,
    marginBottom: 8,
  },
  input: {
    padding: 8,
    backgroundColor: GlobalStyles.colors.primary100,
    borderRadius: 10,
    justifyContent: "center",
  },
  inputText: {
    color: GlobalStyles.colors.primary700,
    fontSize: 16,
  },
  pressed: {
    opacity: 0.75,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  calenderBox: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 16,
    width: "100%",
  },
  closeButton: {
    alignSelf: "flex-end",
    padding: 8,
    marginTop: 4,
  },
  closeText: {
    color: GlobalStyles.colors.primary500,
    fontWeight: "bold",
  },
});
