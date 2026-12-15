interface ImportMetaEnv {
  /** GoatCounter count URL (https://<code>.goatcounter.com/count). Unset = no analytics. */
  readonly PUBLIC_GOATCOUNTER_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface Window {
  goatcounter?: {
    count: (vars: { path: string; title?: string; referrer?: string; event?: boolean }) => void;
  };
}
