import type { JSX } from "react";

export default function GlobalStyles(): JSX.Element {
    return (
        <style>{`
      @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap');

      * { box-sizing: border-box; }

      @keyframes pulse {
        0%, 100% { opacity: 1; transform: scale(1); }
        50%       { opacity: 0.5; transform: scale(0.8); }
      }
      @keyframes blink {
        0%, 100% { opacity: 1; }
        50%       { opacity: 0; }
      }
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(6px); }
        to   { opacity: 1; transform: translateY(0); }
      }

      ::-webkit-scrollbar              { width: 4px; }
      ::-webkit-scrollbar-track        { background: transparent; }
      ::-webkit-scrollbar-thumb        { background: rgba(255,255,255,0.08); border-radius: 4px; }
      ::-webkit-scrollbar-thumb:hover  { background: rgba(255,255,255,0.14); }
    `}</style>
    );
}