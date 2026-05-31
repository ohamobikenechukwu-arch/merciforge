import PasswordDisplay from "./PasswordDisplay";
import PasswordOptions from "./PasswordOptions";
import { usePassword } from "../context/PasswordContext";

const PasswordGenerator = () => {
  const { generatePassword } = usePassword();

  return (
    <div className="generator-container">
      <h1> Welcome to merciforge</h1>
<p>Your personal shield in the digital world </p>

      <PasswordDisplay />
      <PasswordOptions />

      <button
        onClick={generatePassword}
        className="generate-btn"
      >
         Generate Password
      </button>
    </div>
  );
};

export default PasswordGenerator;