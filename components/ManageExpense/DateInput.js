import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { useState } from "react";
import { GlobalStyles } from "../../constants/styles";
import DateItemPicker from "react-native-ui-datepicker";
import dayjs from "dayjs";

function DateInput({ label, date, onChangeDate, style }) {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={[styles.inputContainer, style]}>
      <Text style={styles.label}>{label}</Text>

      <Pressable
        style={({ pressed }) => [styles.input, pressed && styles.pressed]}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.inputText}>
          {date
            ? dayjs(date).format("YYYY-MM-DD")
            : dayjs().format("YYYY-MM-DD")}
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
              maxDate={dayjs()}
              onChange={(params) => {
                onChangeDate(params.date);
                setModalVisible(false);
              }}
              styles={{
                today: {
                  borderColor: GlobalStyles.colors.primary500,
                  borderWidth: 2,
                  borderRadius: 10,
                },
                today_label: {
                  color: GlobalStyles.colors.primary500,
                  fontWeight: "bold",
                },
                selected: {
                  backgroundColor: GlobalStyles.colors.primary500,
                  borderRadius: 10,
                },
                selected_label: {
                  color: "white",
                  fontWeight: "bold",
                },
              }}
            />
            <View style={styles.footerButtons}>
              <Pressable
                style={styles.closeButton}
                onPress={() => {
                  onChangeDate(dayjs());
                  setModalVisible(false);
                }}
              >
                <Text style={styles.closeText}>Cancel</Text>
              </Pressable>
              <Pressable
                style={styles.closeButton}
                onPress={() => onChangeDate(dayjs())}
              >
                <Text style={styles.closeText}>Today</Text>
              </Pressable>
            </View>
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
    fontSize: 20,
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
    padding: 8,
    marginTop: 4,
  },
  closeText: {
    color: GlobalStyles.colors.primary500,
    fontWeight: "bold",
  },
  footerButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
