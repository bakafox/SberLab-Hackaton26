import type { FC } from 'react'
import type { ProjectPublic } from '@/types/projects'
import { IconSearch } from '@salutejs/plasma-icons'
import { Checkbox, ModalBase, PopupBaseProvider, TextField } from '@salutejs/plasma-web'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ExploreCard from '@/components/ExploreCard'
import { getExploreProjects, getMyUserData } from '@/placeholders'
import styles from './ExplorePage.module.css'

type ModalStatus = 'expand' | 'none'

const ExplorePage: FC = () => {
    const navigate = useNavigate()
    const [modalStatus, setModalStatus] = useState<ModalStatus>('none')
    const [modalProjectId, setModalProjectId] = useState<number>(0)

    const [search, setSearch] = useState<string>('')
    const [filterByInterests, setFilterByInterests] = useState<boolean>(false)

    const [projects, setProjects] = useState<ProjectPublic[]>([])
    const userData = getMyUserData()

    useEffect(() => {
        setProjects(getExploreProjects())
    }, [])

    const handleExpandProject = useCallback((id: number) => {
        setModalProjectId(id)
        setModalStatus('expand')
    }, [navigate])

    const filteredProjects = useMemo(() => {
        const q = search.toLowerCase().trim()

        return projects.filter((p) => {
            if (!q) {
                return true
            }
            return (
                p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
            )
        }).filter((p) => {
            if (!filterByInterests) {
                return true
            }
            for (const spec of p.specsNeeded) {
                if (userData.specs.includes(spec)) {
                    return true
                }
            }
            return false
        }).sort((a, b) => b.activity - a.activity)
    }, [projects, search, filterByInterests])

    return (
        <PopupBaseProvider>
            <div className={styles['page-wrap']}>
                <section className={styles['search-wrap']}>
                    <h2>Откройте для себя что-то новое</h2>

                    <TextField
                        appearance="default"
                        placeholder="Поиск по названиям и описаниям"
                        contentLeft={<IconSearch size="s" color="inherit" />}
                        value={search} onChange={e => setSearch(e.target.value)}
                    />

                    <Checkbox
                        label="Показывать только проекты, соответствующие моим навыкам"
                        checked={filterByInterests} onChange={e => setFilterByInterests(e.target.checked)}
                    />
                </section>

                <div className={styles['page-wrap']}>
                    {filteredProjects.map(p => (
                        <ExploreCard
                            key={p.id}
                            projectData={p}
                            onExpand={() => handleExpandProject(p.id)}
                        />
                    ))}
                </div>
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
