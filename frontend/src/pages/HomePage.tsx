import type { FC } from 'react'
import type { ProjectEditable, ProjectFull } from '@/types/projects'
import { IconPlusCircle } from '@salutejs/plasma-icons'
import { Card, CardContent, ModalBase, PopupBaseProvider } from '@salutejs/plasma-web'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProjectCard from '@/components/ProjectCard'
import ProjectForm from '@/forms/ProjectForm'
import { getHomeProjects } from '@/placeholders'
import styles from './HomePage.module.css'

type ModalStatus = 'create' | 'edit' | 'none'

const HomePage: FC = () => {
    const navigate = useNavigate()
    const [modalStatus, setModalStatus] = useState<ModalStatus>('none')
    const [modalProjectId, setModalProjectId] = useState<number>(0)

    const [projects, setProjects] = useState<ProjectFull[]>([])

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
        const newProject: ProjectFull = {
            id: projects.length - 1,
            activityMap: [],
            name: newData.name,
            description: newData.description,
            isArchived: newData.isArchived,
            specsNeeded: newData.specsNeeded,
            linkGL: newData.linkGL,
            linkTG: newData.linkTG,
            linksEtc: newData.linksEtc,
            members: [],
        }

        setProjects([...projects, newProject])
    }, [])

    const handleEdit = useCallback((newData: ProjectEditable) => {
        // Здесь типа загрузка изменений
        const newProject: ProjectFull = {
            ...projects[modalProjectId],
            name: newData.name,
            description: newData.description,
            isArchived: newData.isArchived,
            specsNeeded: newData.specsNeeded,
            linkGL: newData.linkGL,
            linkTG: newData.linkTG,
            linksEtc: newData.linksEtc,
        }

        setProjects(projects.map(p => p.id === modalProjectId ? newProject : p))
    }, [])

    const editableProject = useMemo(() => {
        return projects.find(p => p.id === modalProjectId) ?? null
    }, [modalProjectId])

    const initialProjectData = useMemo(() => {
        if (!editableProject)
            return undefined

        return {
            name: editableProject.name,
            description: editableProject.description,
            isArchived: editableProject.isArchived,
            specsNeeded: editableProject.specsNeeded,
        } as ProjectEditable
    }, [editableProject])

    function checkForPrivileges(projectId: number): boolean {
        // Временная мера, пока нет связи с бэкендом!!!
        return (projectId % 2) === 0
    }

    return (
        <PopupBaseProvider>
            <div className={styles['layout-wrap']}>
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
                    checkForPrivileges(2) && (
                        <Card onClick={() => setModalStatus('create')}>
                            <CardContent className={styles['projects-new']}>
                                <IconPlusCircle size="m" color="auto" />
                                Новый проект
                            </CardContent>
                        </Card>
                    )
                }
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
