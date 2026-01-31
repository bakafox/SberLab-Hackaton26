import type { FC } from 'react'
import type { ProjectPublic } from '@/types/projects'
import { ModalBase, PopupBaseProvider } from '@salutejs/plasma-web'
import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ExploreCard from '@/components/ExploreCard'
import { getExploreProjects } from '@/placeholders'
import styles from './HomePage.module.css'

type ModalStatus = 'expand' | 'none'

const ExplorePage: FC = () => {
    const navigate = useNavigate()
    const [modalStatus, setModalStatus] = useState<ModalStatus>('none')
    const [modalProjectId, setModalProjectId] = useState<number>(0)

    const [projects, setProjects] = useState<ProjectPublic[]>([])

    useEffect(() => {
        setProjects(getExploreProjects())
    }, [])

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
