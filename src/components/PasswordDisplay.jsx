import { usePassword } from "../context/PasswordContext";

const PasswordDisplay = () => {
  const { password, copyToClipboard, copied } = usePassword();

  return (
    <div className="display-container">
      <input
        type="text"
        value={password}
        readOnly
        placeholder="Your password will appear here..."
        className="password-input"
      />
      <button
        onClick={copyToClipboard}
        className="copy-btn"
        disabled={!password}
      >
        {copied ? " Copied!" : " Copy"}
      </button>
    </div>
  );
};

export default PasswordDisplay;