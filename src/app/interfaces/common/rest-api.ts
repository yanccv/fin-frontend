export interface RestApi {
    success: boolean;
    data: any;
    token?: string;
    error?: string;
    message?: string[];
}
