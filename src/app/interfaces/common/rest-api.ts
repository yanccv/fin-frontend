export interface RestApi {
    success: boolean;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data: any;
    token?: string;
    error?: string;
    message?: string[];
    total?: number;
    hoy?: string;
}
