import { useState, type JSX } from "react";
import LandingPage from "./page/LandingPage";
import BuilderPage from "./page/BuilderPage";
import GlobalStyles from "./components/GlobalStyles";
import { type PageName } from "./types";

export default function App(): JSX.Element {
  const [page, setPage] = useState<PageName>("landing");
  const [prompt, setPrompt] = useState<string>("");

  const handleGenerate = (p: string): void => {
    setPrompt(p);
    setPage("builder");
  };

  const handleBack = (): void => {
    setPage("landing");
  };

  return (
    <>
      <GlobalStyles />
      {page === "landing" ? (
        <LandingPage onGenerate={handleGenerate} />
      ) : (
        <BuilderPage prompt={prompt} onBack={handleBack} />
      )}
    </>
  );
}