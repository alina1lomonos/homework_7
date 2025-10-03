import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

const translations = {
  en: {
    greeting: "English language was chosen",
  },
  ru: {
    greeting: "Был выбран английский язык",
  },
};

const TextDisplay = () => {
  const { language } = useContext(LanguageContext);

  return <h1 className="greeting-text">{translations[language].greeting}</h1>;
};

export default TextDisplay;
