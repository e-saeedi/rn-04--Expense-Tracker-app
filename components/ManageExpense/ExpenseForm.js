import { Alert, StyleSheet, Text, View } from "react-native";
import { useState } from "react";
import dayjs from "dayjs";

import Input from "./Input";
import Button from "../UI/Button";
import DateInput from "./DateInput";
import { GlobalStyles } from "../../constants/styles";

function ExpenseForm({ onCancel, onSubmit, submitButtonLabel, defaultValues }) {
  const [inputs, setInputs] = useState({
    amount: {
      value: defaultValues ? defaultValues.amount.toString() : "",
      isValid: true,
    },
    date: {
      value: defaultValues
        ? dayjs(defaultValues.date).format("YYYY-MM-DD")
        : dayjs().format("YYYY-MM-DD"),
      isValid: true,
    },
    description: {
      value: defaultValues ? defaultValues.description : "",
      isValid: true,
    },
  });

  function inputChangedHandler(inputIdentifier, enteredValue) {
    setInputs((curInputs) => {
      return {
        ...curInputs,
        [inputIdentifier]: { value: enteredValue, isValid: true },
      };
    });
  }

  function submitHandler() {
    const expenseDate = {
      amount: +inputs.amount.value,
      date: new Date(inputs.date.value),
      description: inputs.description.value,
    };

    const amountIsValid = !isNaN(expenseDate.amount) && expenseDate.amount > 0;
    const dateIsValid =
      expenseDate.date.toString() !== "Invalid Date" &&
      !dayjs(inputs.date.value).isAfter(dayjs(), "day");
    const descriptionIsValid = expenseDate.description.trim().length > 0;

    if (!amountIsValid || !descriptionIsValid || !dateIsValid) {
      //   Alert.alert("Invalid input", "Please check your input values");

      setInputs((curInputs) => {
        return {
          amount: { value: curInputs.amount.value, isValid: amountIsValid },
          date: { value: curInputs.date.value, isValid: dateIsValid },
          description: {
            value: curInputs.description.value,
            isValid: descriptionIsValid,
          },
        };
      });
      return;
    }
    onSubmit(expenseDate);
  }

  const formIsInvalid =
    !inputs.amount.isValid ||
    !inputs.date.isValid ||
    !inputs.description.isValid;

  return (
    <View style={styles.form}>
      <Text style={styles.title}> Your Expense</Text>
      <View style={styles.inputsRow}>
        <Input
          style={styles.rowInput}
          label="Amount:"
          invalid={!inputs.amount.isValid}
          TextInputConfig={{
            fontSize: 18,
            height: 42,
            keyboardType: "decimal-pad",
            onChangeText: inputChangedHandler.bind(this, "amount"),
            value: inputs.amount.value,
          }}
        />
        <DateInput
          style={styles.rowInput}
          label="date:"
          date={inputs.date.value}
          onChangeDate={(newDate) => {
            const formattedDate = dayjs(newDate).format("YYYY-MM-DD");
            inputChangedHandler("date", formattedDate);
          }}
        />
      </View>

      <Input
        label="Description:"
        invalid={!inputs.description.isValid}
        TextInputConfig={{
          fontSize: 15,
          multiline: true,
          onChangeText: inputChangedHandler.bind(this, "description"),
          value: inputs.description.value,
        }}
      />
      {formIsInvalid && (
        <Text style={styles.erorrtext}>
          Invalid input values - please check your entered data!
        </Text>
      )}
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
  erorrtext: {
    textAlign: "center",
    color: GlobalStyles.colors.error500,
    margin: 8,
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
