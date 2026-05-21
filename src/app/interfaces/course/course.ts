interface Info {
  content: string;
  title: string;
}

export interface Course {
    id: number;
    room_id?: number;
    title?: String;
    code: String;
    info?: Info[];
    directory?: String;
    course_language?: String;
    description?: String;
    category_code?: String;
    visibility?: number;
    show_score?: number;
    tutor_name?: String;
    visual_code?: String;
    department_name?: String;
    department_url?: String;
    disk_quota?: number;
    last_visit?: Date;
    last_edit?: Date;
    creation_date?: Date;
    expiration_date?: Date;
    subscribe?: number;
    unsubscribe?: number;
    registration_code?: String;
    legal?: String;
    activate_legal?: number;
    add_teachers_to_sessions_courses?: number;
    course_type_id?: number;
    costo: number;
    category_name?: string;
}
