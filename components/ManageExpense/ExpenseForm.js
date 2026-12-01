import { StyleSheet, Text, View } from "react-native";
import { useState } from "react";
import dayjs from "dayjs";

import Input from "./Input";
import Button from "../UI/Button";
import DateInput from "./DateInput";
import { GlobalStyles } from "../../constants/styles";

function ExpenseForm({ onCancel, onSubmit, submitButtonLabel }) {
  const [inputValues, setInputValues] = useState({
    amount: "",
    date: dayjs().format("YYYY-MM-DD"),
    description: "",
  });

  function inputChangedHandler(inputIdentifier, enteredValue) {
    setInputValues((curInputValues) => {
      return {
        ...curInputValues,
        [inputIdentifier]: enteredValue,
      };
    });
  }

  function submitHandler() {
    const expenseDate = {
      amount: +inputValues.amount,
      date: new Date(inputValues.date),
      description: inputValues.description,
    };

    onSubmit(expenseDate);
  }

  return (
    <View style={styles.form}>
      <Text style={styles.title}> Your Expense</Text>
      <View style={styles.inputsRow}>
        <Input
          style={styles.rowInput}
          label="Amount:"
          TextInputConfig={{
            fontSize: 18,
            keyboardType: "decimal-pad",
            onChangeText: inputChangedHandler.bind(this, "amount"),
            value: inputValues.amount,
          }}
        />
        <DateInput
          style={styles.rowInput}
          label="date:"
          date={inputValues.date}
          onChangeDate={(newDate) => {
            const formattedDate = dayjs(newDate).format("YYYY-MM-DD");
            inputChangedHandler("date", formattedDate);
          }}
        />
      </View>

      <Input
        label="Description:"
        TextInputConfig={{
          fontSize: 15,
          backgroundColor: GlobalStyles.colors.primary100,
          borderRadius: 10,
          multiline: true,
          onChangeText: inputChangedHandler.bind(this, "description"),
          value: inputValues.description,
        }}
      />
      <View style={styles.Buttons}>
        <Button style={styles.Button} mode="flat" onPress={onCancel}>
          Cancel
        </Button>
        <Button style={styles.Button} onPress={submitHandler}>
          {submitButtonLabel}
        </Button>
      </View>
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
  Buttons: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 16,
  },
  Button: {
    minWidth: 120,
    marginHorizontal: 8,
  },
});
