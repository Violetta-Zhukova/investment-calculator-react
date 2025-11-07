import { useState } from "react";

export default function Input({ userInput, onChange }) {
  return (
    <section id="user-input">
      <div className="input-group">
        <p>
          <label>Сумма первоначальных инвестиций</label>
          <input
            onChange={(event) =>
              onChange("initialInvestment", event.target.value)
            }
            type="number"
            name="initialInvestment"
            value={userInput.initialInvestment}
            required
          />
        </p>
        <p>
          <label>Сумма, инвестируемая ежегодно</label>
          <input
            onChange={(event) =>
              onChange("annualInvestment", event.target.value)
            }
            type="number"
            name="annualInvestment"
            value={userInput.annualInvestment}
            required
          />
        </p>
      </div>
      <div className="input-group">
        <p>
          <label>Ожидаемая годовая доходность (в %)</label>
          <input
            onChange={(event) => onChange("expectedReturn", event.target.value)}
            type="number"
            name="expectedReturn"
            value={userInput.expectedReturn}
            required
          />
        </p>
        <p>
          <label>Срок инвестирования (лет)</label>
          <input
            onChange={(event) => onChange("duration", event.target.value)}
            type="number"
            name="duration"
            value={userInput.duration}
            required
          />
        </p>
      </div>
    </section>
  );
}
