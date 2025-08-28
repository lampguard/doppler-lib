export interface ApiResponse<T = any> {
  status: number;
  data: T;
  message?: string;
}

export interface ApplicationConfigMap {
  onboarding: "1" | "0";
  password_reset_mode: "code" | "token";
  waitlist_open: "1" | "0";
};

function setDefaultConfig() {
  const defaultConfig: ApplicationConfigMap = {
    onboarding: "1",
    password_reset_mode: "code",
    waitlist_open: "1",
  };
  return defaultConfig;
}

export { setDefaultConfig };
