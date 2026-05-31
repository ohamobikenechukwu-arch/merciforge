import { usePassword } from "../context/PasswordContext";

const PasswordOptions = () => {
  const {
    length, setLength,
    includeNumbers, setIncludeNumbers,
    includeSymbols, setIncludeSymbols,
    includeUppercase, setIncludeUppercase,
  } = usePassword();

  return (
    <div className="options-container">

    

      {/* Uppercase */}
      <div className="option-row">
        <label>Include Uppercase</label>
        <input
          type="checkbox"
          checked={includeUppercase}
          onChange={(e) => setIncludeUppercase(e.target.checked)}
        />
      </div>

      {/* Numbers */}
      <div className="option-row">
        <label>Include Numbers</label>
        <input
          type="checkbox"
          checked={includeNumbers}
          onChange={(e) => setIncludeNumbers(e.target.checked)}
        />
      </div>

      {/* Symbols */}
      <div className="option-row">
        <label>Include Symbols</label>
        <input
          type="checkbox"
          checked={includeSymbols}
          onChange={(e) => setIncludeSymbols(e.target.checked)}
        />
      </div>

    </div>
  );
};

export default PasswordOptions;