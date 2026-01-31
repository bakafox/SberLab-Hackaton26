import type { UserData } from './users'

export interface ProjectPublic {
    id: number,
    ownerId: number,
    name: string,
    description: string,
    specsNeeded: string[],
    requests?: number,
    activity: number,
    isForDiploma: boolean,
    isArchived: boolean,
    isPendingReq: boolean,
}

export interface ProjectPrivate {
    members: UserData[],
    linkTG: string,
    linkGL: string,
    linksEtc: string[],
}

export interface ProjectEditable extends Omit<
    ProjectPublic,
    'id' | 'ownerId' | 'requests' | 'activity' | 'isPendingReq'
> {}
