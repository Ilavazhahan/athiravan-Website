import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';
import { Check } from './Icons';

type Say = (message: string) => void;

const ToastContext = createContext<Say>(() => {});

/** Call `const say = useToast(); say('Copied')` from any component. */
export const useToast = (): Say => useContext(ToastContext);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [text, setText] = useState('Copied');
  const [show, setShow] = useState(false);
  const timer = useRef(0);

  const say = useCallback<Say>((message) => {
    setText(message);
    setShow(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setShow(false), 2600);
  }, []);

  return (
    <ToastContext.Provider value={say}>
      {children}
      {/* ===== TOAST ===== */}
      <div className={'toast' + (show ? ' show' : '')} id="toast" role="status" aria-live="polite">
        <i>
          <Check />
        </i>
        <span id="toastT">{text}</span>
      </div>
    </ToastContext.Provider>
  );
}
