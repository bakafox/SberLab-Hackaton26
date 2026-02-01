import type { FC } from 'react'
import type { ProjectEditable, ProjectFull } from '@/types/projects'
import { IconPlusCircle } from '@salutejs/plasma-icons'
import { Card, CardContent, ModalBase, PopupBaseProvider } from '@salutejs/plasma-web'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProjectCard from '@/components/ProjectCard'
import ProjectForm from '@/forms/ProjectForm'
import { getHomeProjects, getMyUserData } from '@/placeholders'
import styles from './HomePage.module.css'

type ModalStatus = 'create' | 'edit' | 'none'

const HomePage: FC = () => {
    const navigate = useNavigate()
    const [modalStatus, setModalStatus] = useState<ModalStatus>('none')
    const [modalProjectId, setModalProjectId] = useState<number>(0)

    const [projects, setProjects] = useState<ProjectFull[]>([])
    const userdata = getMyUserData()

    useEffect(() => {
        setProjects(getHomeProjects())
    }, [])

    const handleEditOpen = useCallback((id: number) => {
        setModalProjectId(id)
        setModalStatus('edit')
    }, [])

    const handleSelectProject = useCallback((id: number) => {
        navigate(`/projects/${id}`)
    }, [navigate])

    const handleCreate = useCallback((newData: ProjectEditable) => {
        // Здесь типа загрузка и получение НОВОГО ID
        // (по идее тут получаем как раз верный проект)
        setProjects((prev) => {
            const newProject: ProjectFull = {
                id: Math.max(0, ...prev.map(p => p.id)) + 1,
                activityMap: [],
                name: newData.name,
                description: newData.description,
                isArchived: newData.isArchived,
                isForDiploma: newData.isForDiploma,
                isPendingReq: false,
                specsNeeded: newData.specsNeeded,
                linkGL: newData.linkGL,
                linkTG: newData.linkTG,
                linksEtc: newData.linksEtc,
                members: 1,
                requests: 0,
            }

            return [...prev, newProject]
        })

        setModalStatus('none')
    }, [])

    const handleEdit = useCallback((newData: ProjectEditable) => {
        // Здесь типа загрузка изменений
        setProjects(prev =>
            prev.map(p =>
                p.id === modalProjectId
                    ? {
                            ...p,
                            ...newData,
                        }
                    : p,
            ),
        )

        setModalStatus('none')
    }, [modalProjectId])

    const editableProject = useMemo(() => {
        return projects.find(p => p.id === modalProjectId) ?? null
    }, [projects, modalProjectId])

    const initialProjectData = useMemo(() => {
        if (!editableProject) {
            return undefined
        }

        return {
            ...editableProject,
        }
    }, [editableProject])

    function checkForPrivileges(projectId: number): boolean {
        return userdata.role !== 'student'
    }

    return (
        <PopupBaseProvider>
            <div className={styles['page-wrap']}>
                <h3>Выберите карточку проекта, чтобы увидеть подробности.</h3>

                <div className={styles['page-wrap']}>
                    {projects.map(p => (
                        <ProjectCard
                            key={p.id}
                            projectData={p}
                            isProjectOwner={checkForPrivileges(p.id)}
                            onSelect={() => handleSelectProject(p.id)}
                            onEdit={() => handleEditOpen(p.id)}
                        />
                    ))}

                    {
                        (userdata.role !== 'student') && (
                            <Card onClick={() => setModalStatus('create')}>
                                <CardContent className={styles['projects-new']}>
                                    <IconPlusCircle size="m" color="auto" />
                                    Новый проект
                                </CardContent>
                            </Card>
                        )
                    }
                </div>
            </div>

            <ModalBase
                hasClose={false}
                closeOnEsc={false}
                closeOnOverlayClick={false}
                onClose={() => setModalStatus('none')}
                opened={modalStatus !== 'none'}
                placement="center"
                hasBody
                style={{ maxHeight: '100vh', overflow: 'auto' }}
            >
                {modalStatus === 'create'
                    ? (
                            <ProjectForm
                                submitLabel="Создать!"
                                onCancel={() => setModalStatus('none')}
                                onSubmit={newProjectData => handleCreate(newProjectData)}
                            />
                        )
                    : (
                            <ProjectForm
                                initialProjectData={initialProjectData}
                                submitLabel="Сохранить"
                                onCancel={() => setModalStatus('none')}
                                onSubmit={newProjectData => handleEdit(newProjectData)}
                            />
                        )}
            </ModalBase>
        </PopupBaseProvider>
    )
}

export default HomePage
