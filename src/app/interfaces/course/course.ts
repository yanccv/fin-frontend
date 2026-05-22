interface Info {
  content: string;
  title: string;
}

export interface Course {
    id: number;
    room_id?: number;
    title?: string;
    code: string;
    info?: Info[];
    directory?: string;
    course_language?: string;
    description?: string;
    category_code?: string;
    visibility?: number;
    show_score?: number;
    tutor_name?: string;
    visual_code?: string;
    department_name?: string;
    department_url?: string;
    disk_quota?: number;
    last_visit?: Date;
    last_edit?: Date;
    creation_date?: Date;
    expiration_date?: Date;
    subscribe?: number;
    unsubscribe?: number;
    registration_code?: string;
    legal?: string;
    activate_legal?: number;
    add_teachers_to_sessions_courses?: number;
    course_type_id?: number;
    costo: number;
    category_name?: string;
}
