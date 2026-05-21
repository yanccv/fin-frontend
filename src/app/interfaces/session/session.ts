export interface Session {
    id?: number;
    id_coach: number;
    session_category_id: number;
    name?: string;
    costo?: number;
    image?: string;
    description:	string;
    show_description: number
    duration: number;
    nbr_courses: number;
    nbr_users: number;
    nbr_classes: number;
    session_admin_id: number;
    visibility?: number;
    promotion_id: number;
    display_start_date:Date;
    display_end_date: Date;
    access_start_date: Date;
    access_end_date: Date;
    coach_access_start_date: Date;
    coach_access_end_date: Date;
    send_subscription_notification?: number
}
