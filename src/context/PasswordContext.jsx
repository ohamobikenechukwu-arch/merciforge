import { createContext, useState, useCallback, useContext } from "react";

// Create the context
const PasswordContext = createContext();

// Create the provider
export const PasswordProvider = ({ children }) => {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(12);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [copied, setCopied] = useState(false);

  const generatePassword = useCallback(() => {
    let characters = "abcdefghijklmnopqrstuvwxyz";
    if (includeUppercase) characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeNumbers) characters += "0123456789";
    if (includeSymbols) characters += "!@#$%^&*()_+-=[]{}|;:,.<>?";

    let result = "";
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    setPassword(result);
    setCopied(false);
  }, [length, includeNumbers, includeSymbols, includeUppercase]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <PasswordContext.Provider value={{
      password, length, setLength,
      includeNumbers, setIncludeNumbers,
      includeSymbols, setIncludeSymbols,
      includeUppercase, setIncludeUppercase,
      generatePassword, copyToClipboard, copied
    }}>
      {children}
    </PasswordContext.Provider>
  );
};

export const usePassword = () => useContext(PasswordContext);