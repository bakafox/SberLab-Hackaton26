import type { UserData } from './users'

export interface ProjectPublic {
    id: number,
    name: string,
    description: string,
    specsNeeded: string[],
    activity: number, // "Число от 0.0 до 1.0", по заверениям бэкенда
    isForDiploma: boolean,
    isPendingReq: boolean,
}

export interface ProjectPrivate {
    members: UserData['id'][],
    activityMap: ProjectPublic['activity'][], // Состоит ровно из 28 чисел
    linkTG: string,
    linkGL: string,
    linksEtc: string[],
    isArchived: boolean,
    requests?: number, // Возвращатся только для не-студентов
}

export interface ProjectFull extends Omit<
    ProjectPublic,
    'isPendingReq' | 'isForDiploma' | 'activity'
>, ProjectPrivate {}

export interface ProjectEditable extends Omit<
    ProjectFull,
    'id' | 'activity' | 'isPendingReq' | 'members' | 'activityMap' | 'requests'
> {
    isForDiploma: boolean,
}
