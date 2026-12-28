import { nightPromptAt, type NightPrompt } from "@mortero/shared/nightPrompts";
import { useEffect, useState } from "react";
import { FESTIVE_SHIFT } from "./christmas";

/** setTimeout no soporta esperas más largas que esto (unos 24 días): se vuelve a calcular al llegar. */
const MAX_WAIT_MS = 2 ** 31 - 1;

/** La consigna de ahora. Cambia sola a la hora justa, y al volver a la app si el celu estaba bloqueado. */
export function useNightPrompt(): NightPrompt | null {
  const [prompt, setPrompt] = useState(() => nightPromptAt(Date.now() + FESTIVE_SHIFT).prompt);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    function update() {
      clearTimeout(timer);
      const now = Date.now() + FESTIVE_SHIFT;
      const { prompt: current, changesAt } = nightPromptAt(now);
      setPrompt(current);
      if (changesAt !== null) timer = setTimeout(update, Math.min(changesAt - now, MAX_WAIT_MS));
    }
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return prompt;
}
