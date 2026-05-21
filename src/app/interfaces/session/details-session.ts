import { Session } from "../session/session";
import { ApiResponse } from "../common/api-response";
import { User } from "../user/user";
import { Course } from "../course/course";
import { SessionCategory } from "./session-category";

export interface DetailsSession {
    category: SessionCategory
    courses: Course[];
    session: Session;
    user: ApiResponse<User>;
}
