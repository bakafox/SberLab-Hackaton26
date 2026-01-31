import type { FC } from 'react'
import type { ProjectEditable, ProjectPublic } from '@/types/projects'
import { IconPlusCircle } from '@salutejs/plasma-icons'
import { Card, CardContent, ModalBase, PopupBaseProvider } from '@salutejs/plasma-web'
import { useCallback, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ExploreCard from '@/components/ExploreCard'
import styles from './HomePage.module.css'

type ModalStatus = 'expand' | 'none'

const ExplorePage: FC = () => {
    const navigate = useNavigate()
    const [modalStatus, setModalStatus] = useState<ModalStatus>('none')
    const [modalProjectId, setModalProjectId] = useState<number>(0)

    const [projects, setProjects] = useState<ProjectPublic[]>([
        {
            id: 1,
            name: 'Alpha',
            description: 'ddfgdfgsfdg',
            specsNeeded: ['TypeScript', 'Java', 'Kotlin', 'Linux', 'Ruby'],
            activity: 0.15,
            isForDiploma: false,
            isPendingReq: false,
        },
        {
            id: 2,
            name: 'Beta',
            description: 'ddfgdfgsfdg',
            specsNeeded: ['Python'],
            activity: 0.78,
            isForDiploma: true,
            isPendingReq: false,
        },
        {
            id: 3,
            name: 'Gamma',
            description: '',
            specsNeeded: ['Java', 'Machine Learning'],
            activity: 0.41,
            isForDiploma: false,
            isPendingReq: false,
        },
        {
            id: 4,
            name: 'ялялялялялялялялялялялялялялляляляляляляляляля',
            description: 'euyeuioeghfuisdhgiusfdhgiudfhgeuyeuioeghfuisdhgiusfdhgiudfhgeuyeuioeghfuisdhgiusfdhgiudfhgeuyeuioeghfuisdhgiusfdhgiudfhgeuyeuioeghfuisdhgiusfdhgiudfhg',
            specsNeeded: ['Laravel', 'Zig', 'Rust', 'C++', 'JavaScript', 'TypeScript', 'Python', 'Django', 'Linux'],
            activity: 0.41,
            isForDiploma: false,
            isPendingReq: false,
        },
        {
            id: 5,
            name: 'Ещё крутой проект',
            description: 'ddfgdfgsfdg',
            specsNeeded: ['TypeScript', 'Java', 'Kotlin', 'Linux', 'Ruby'],
            activity: 0.15,
            isForDiploma: false,
            isPendingReq: false,
        },
        {
            id: 6,
            name: 'Тоже ничего такой проектик',
            description: 'ddfgdfgsfdg',
            specsNeeded: ['Python'],
            activity: 0.78,
            isForDiploma: true,
            isPendingReq: false,
        },
    ])

    const handleExpandProject = useCallback((id: number) => {
        setModalProjectId(id)
        setModalStatus('expand')
    }, [navigate])

    return (
        <PopupBaseProvider>
            <div className={styles['layout-wrap']}>
                {projects.map(p => (
                    <ExploreCard
                        key={p.id}
                        projectData={p}
                        onExpand={() => handleExpandProject(p.id)}
                    />
                ))}
            </div>

            <ModalBase
                onClose={() => setModalStatus('none')}
                opened={modalStatus !== 'none'}
                placement="center"
                hasBody
                style={{ maxHeight: '100vh', overflow: 'auto' }}
            >
                Ворк Ин Прогресс! (хочу спать…)
            </ModalBase>
        </PopupBaseProvider>
    )
}

export default ExplorePage
