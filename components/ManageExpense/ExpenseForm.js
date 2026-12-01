import { View } from "react-native";
import { useState } from "react";
import Input from "./Input";
import DateInput from "./DateInput";

function ExpenseForm() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  return (
    <View>
      <Input
        label="Amount"
        TextInputConfig={{
          keyboardType: "decimal-pad",
        }}
      />
      <DateInput
        label="Date"
        date={selectedDate}
        onchangeDate={(newDate) => setSelectedDate(new Date(newDate))}
      />
      <Input label="Description" />
    </View>
  );
}
export default ExpenseForm;
