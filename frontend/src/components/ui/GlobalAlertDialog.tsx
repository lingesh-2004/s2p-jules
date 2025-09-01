import React, { createContext, useContext, useState, ReactNode } from "react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";

interface GlobalAlertOptions {
  onConfirm?: () => void;
  confirmText?: string;
  cancelText?: string;
}

type ShowAlertArg = string | { message: string; options?: GlobalAlertOptions };

interface GlobalAlertContextType {
  showAlert: (message: string, options?: GlobalAlertOptions) => void;
}

const GlobalAlertContext = createContext<GlobalAlertContextType | undefined>(
  undefined
);

export const useGlobalAlert = () => {
  const ctx = useContext(GlobalAlertContext);
  if (!ctx)
    throw new Error("useGlobalAlert must be used within GlobalAlertProvider");
  return ctx;
};

export const GlobalAlertProvider = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [options, setOptions] = useState<GlobalAlertOptions | undefined>(
    undefined
  );

  const showAlert = (msg: string, opts?: GlobalAlertOptions) => {
    setMessage(msg);
    setOptions(opts);
    setOpen(true);
  };

  const handleConfirm = () => {
    setOpen(false);
    if (options?.onConfirm) options.onConfirm();
  };
  const handleCancel = () => {
    setOpen(false);
  };

  return (
    <GlobalAlertContext.Provider value={{ showAlert }}>
      {children}
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Alert</AlertDialogTitle>
            <AlertDialogDescription>{message}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            {options?.onConfirm ? (
              <>
                <AlertDialogAction onClick={handleConfirm}>
                  {options.confirmText || "OK"}
                </AlertDialogAction>
                <AlertDialogCancel onClick={handleCancel}>
                  {options.cancelText || "Cancel"}
                </AlertDialogCancel>
              </>
            ) : (
              <AlertDialogAction onClick={handleConfirm}>OK</AlertDialogAction>
            )}
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </GlobalAlertContext.Provider>
  );
};
