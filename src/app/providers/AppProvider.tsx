// src/app/providers/AppProvider.tsx

import { ReduxProvider } from "./ReduxProvider";
import { Toaster } from "sonner";

type Props = {
  children: React.ReactNode;
};

export function AppProvider({ children }: Props) {
  return (
    <ReduxProvider>
      {children}
      <Toaster richColors position="top-right" />
    </ReduxProvider>
  );
}