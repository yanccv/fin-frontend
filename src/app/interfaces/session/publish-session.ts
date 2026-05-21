import { Session } from "../session/session";
import { ApiResponse } from "../common/api-response";
import { User } from "../user/user";
import { SessionCategory } from "./session-category";
import { AccessUrl } from "./access-url";

export interface PublishSession {
    accessUrl: ApiResponse<AccessUrl>;
    category: ApiResponse<SessionCategory>;
    session: Session;
    user: ApiResponse<User>;
}