import { StyleSheet, Text, View } from "react-native";
import { useState } from "react";

import Input from "./Input";
import DateInput from "./DateInput";
import { GlobalStyles } from "../../constants/styles";

function ExpenseForm() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  return (
    <View style={styles.form}>
      <Text style={styles.title}> Your Expense</Text>
      <View style={styles.inputsRow}>
        <Input
          style={styles.rowInput}
          label="Amount:"
          TextInputConfig={{
            fontSize: 15,

            keyboardType: "decimal-pad",
          }}
        />
        <DateInput
          style={styles.rowInput}
          label="Date:"
          date={selectedDate}
          onchangeDate={(newDate) => setSelectedDate(new Date(newDate))}
        />
      </View>

      <Input
        label="Description:"
        TextInputConfig={{
          fontSize: 15,
          backgroundColor: GlobalStyles.colors.primary100,
          borderRadius: 10,
          multiline: true,
        }}
      />
    </View>
  );
}
export default ExpenseForm;

const styles = StyleSheet.create({
  form: {
    marginTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
    marginVertical: 24,
    textAlign: "center",
  },
  inputsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  rowInput: {
    flex: 1,
  },
});
