export interface ApiResponse<T = any> {
    status: number;
    data: T;
    message?: string;
}
export interface ApplicationConfigMap {
    onboarding: "1" | "0";
    password_reset_mode: "code" | "token";
    waitlist_open: "1" | "0";
}
declare function setDefaultConfig(): ApplicationConfigMap;
export { setDefaultConfig };
//# sourceMappingURL=api.d.ts.map