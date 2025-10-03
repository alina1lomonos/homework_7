import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

const LanguageSwitcher = () => {
  const { language, toggleLanguage } = useContext(LanguageContext);

  return (
    <button onClick={toggleLanguage} className="lang-btn">
      {language === "en" ? "Switch language" : "Переключить язык"}
    </button>
  );
};

export default LanguageSwitcher;
