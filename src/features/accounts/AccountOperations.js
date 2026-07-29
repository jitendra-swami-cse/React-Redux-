import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deposit, requestLoan, payLoan, withdraw } from "./accountSlice";
import Store from "../../Store";
import { updateName } from "../customers/customerSlice";

function AccountOperations() {
  const dispatch = useDispatch();
  const {
    loan: currLoan,
    loanPurpose: currLoanPurpose,
    convertingCurrency,
  } = useSelector((s) => s.account);

  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawalAmount, setWithdrawalAmount] = useState("");
  const [loanAmount, setLoanAmount] = useState("");
  const [loanPurpose, setLoanPurpose] = useState("");
  const [currency, setCurrency] = useState("USD");

  const [newName, setNewName] = useState("");

  function handleDeposit() {
    dispatch(deposit(depositAmount, currency));
    setDepositAmount("");
  }

  function handleWithdrawal() {
    dispatch(withdraw(withdrawalAmount));
    setWithdrawalAmount("");
  }

  function handleRequestLoan() {
    dispatch(requestLoan(loanAmount, loanPurpose));
    setLoanAmount("");
    setLoanPurpose("");
    console.log(Store.getState("account"));
  }

  function handlePayLoan() {
    dispatch(payLoan());
    setLoanAmount("");
    setLoanPurpose("");
  }
  function handleUpdateName() {
    dispatch(updateName(newName));
  }

  return (
    <div>
      <h2>Your account operations</h2>
      <div className="inputs">
        <div>
          <label>Deposit</label>
          <input
            type="number"
            value={depositAmount}
            onChange={(e) => setDepositAmount(+e.target.value)}
          />
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
          >
            <option value="USD">US Dollar</option>
            <option value="EUR">Euro</option>
            <option value="GBP">British Pound</option>
          </select>

          <button onClick={handleDeposit} disabled={convertingCurrency}>
            {convertingCurrency ? "Converting...." : "Deposit"} {depositAmount}
          </button>
        </div>

        <div>
          <label>Withdraw</label>
          <input
            type="number"
            value={withdrawalAmount}
            onChange={(e) => setWithdrawalAmount(+e.target.value)}
          />
          <button onClick={handleWithdrawal}>
            Withdraw {withdrawalAmount}
          </button>
        </div>

        <div>
          <label>Request loan</label>
          <input
            type="number"
            value={loanAmount}
            onChange={(e) => setLoanAmount(+e.target.value)}
            placeholder="Loan amount"
          />
          <input
            value={loanPurpose}
            onChange={(e) => setLoanPurpose(e.target.value)}
            placeholder="Loan purpose"
          />
          <button onClick={handleRequestLoan}>Request loan</button>
        </div>

        <div>
          <span>
            Pay back ${currLoan}
            {!currLoan ? "." : ` for ${currLoanPurpose}.`}
            &emsp;
          </span>
          <button onClick={handlePayLoan}>Pay loan</button>
        </div>
        <div>
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="New Name"
          />
          <button onClick={handleUpdateName}>Update Name</button>
        </div>
      </div>
    </div>
  );
}

export default AccountOperations;
