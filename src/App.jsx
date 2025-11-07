import Header from "./components/Header";
import Input from "./components/Input";
import Result from "./components/Result";
import { useState } from "react";

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1000,
    expectedReturn: 10,
    duration: 5,
  });

  const inputIsValid = userInput.duration >= 1;

  function handleChange(inputKey, inputValue) {
    setUserInput((prevInput) => {
      return { ...prevInput, [inputKey]: +inputValue };
    });
  }

  return (
    <>
      <Header />
      <main>
        <Input userInput={userInput} onChange={handleChange} />
        {inputIsValid && <Result userInput={userInput} />}
        {!inputIsValid && (
          <p className="center">
            Срок инвестирования не может быть меньше 1 года.
          </p>
        )}
      </main>
    </>
  );
}

export default App;
