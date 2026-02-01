export interface UserStatus {
    id: number,
    name: string,
    role: string,
}

export type UserRole = 'student'
    | 'curator' | 'mentor' | 'teacher'
    | 'hr' | 'admin' | 'sysadmin'

export interface UserData {
    id: number,
    email?: string, // Может не отображаться
    name: string,
    bio?: string, // Может отсутствовать
    role: UserRole,
    specs: string[],
}
