import type { FC } from 'react'
import type { ProjectEditable, ProjectPublic } from '@/types/projects'
import { IconPlusCircle } from '@salutejs/plasma-icons'
import { Card, CardContent, ModalBase, PopupBaseProvider } from '@salutejs/plasma-web'
import { useCallback, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProjectCard from '@/components/ProjectCard'
import ProjectForm from '@/forms/ProjectForm'
import styles from './HomePage.module.css'

type ModalStatus = 'create' | 'edit' | 'none'

const HomePage: FC = () => {
    const navigate = useNavigate()
    const [modalStatus, setModalStatus] = useState<ModalStatus>('none')
    const [modalProjectId, setModalProjectId] = useState<number>(0)

    const [projects, setProjects] = useState<ProjectPublic[]>([
        {
            id: 1,
            ownerId: 15,
            name: 'Alpha',
            description: 'ddfgdfgsfdg',
            specsNeeded: ['TypeScript', 'Java', 'Kotlin', 'Linux', 'Ruby'],
            activity: 0.15,
            isForDiploma: false,
            isArchived: false,
            isPendingReq: false,
        },
        {
            id: 2,
            ownerId: 72,
            name: 'Beta',
            description: 'ddfgdfgsfdg',
            specsNeeded: ['Python'],
            activity: 0.78,
            isForDiploma: true,
            isArchived: false,
            isPendingReq: false,
        },
        {
            id: 3,
            ownerId: 32,
            name: 'Gamma',
            description: 'euyeuioeghfuisdhgiusfdhgiudfhgeuyeuioeghfuisdhgiusfdhgiudfhgeuyeuioeghfuisdhgiusfdhgiudfhgeuyeuioeghfuisdhgiusfdhgiudfhgeuyeuioeghfuisdhgiusfdhgiudfhg',
            specsNeeded: ['Java', 'Machine Learning'],
            activity: 0.41,
            isForDiploma: false,
            isArchived: false,
            isPendingReq: false,
        },
        {
            id: 4,
            ownerId: 32,
            name: 'НуОченьДлинноеИмяБлаБлаБла',
            description: 'euyeuioeghfuisdhgiusfdhgiudfhgeuyeuioeghfuisdhgiusfdhgiudfhgeuyeuioeghfuisdhgiusfdhgiudfhgeuyeuioeghfuisdhgiusfdhgiudfhgeuyeuioeghfuisdhgiusfdhgiudfhg',
            specsNeeded: ['Laravel', 'Zig', 'Rust', 'C++', 'JavaScript', 'TypeScript', 'Python', 'Django', 'Linux'],
            activity: 0.41,
            isForDiploma: false,
            isArchived: true,
            isPendingReq: false,
        },
    ])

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
        const newProject: ProjectPublic = {
            id: projects.length - 1,
            activity: 0.4,
            name: newData.name,
            description: newData.description,
            isArchived: newData.isArchived,
            isForDiploma: newData.isForDiploma,
            specsNeeded: newData.specsNeeded,
            isPendingReq: false,
            ownerId: 72,
        }

        setProjects([...projects, newProject])
    }, [])

    const handleEdit = useCallback((newData: ProjectEditable) => {
        // Здесь типа загрузка изменений
        const newProject: ProjectPublic = {
            ...projects[modalProjectId],
            name: newData.name,
            description: newData.description,
            isArchived: newData.isArchived,
            isForDiploma: newData.isForDiploma,
            specsNeeded: newData.specsNeeded,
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
            isForDiploma: editableProject.isForDiploma,
            specsNeeded: editableProject.specsNeeded,
        } as ProjectEditable
    }, [editableProject])

    return (
        <PopupBaseProvider>
            <div className={styles['layout-wrap']}>
                {projects.map(p => (
                    <ProjectCard
                        key={p.id}
                        projectData={p}
                        isEditable={p.ownerId === 72}
                        onSelect={() => handleSelectProject(p.id)}
                        onEdit={() => handleEditOpen(p.id)}
                    />
                ))}

                <Card onClick={() => setModalStatus('create')}>
                    <CardContent className={styles['projects-new']}>
                        <IconPlusCircle size="m" color="auto" />
                        Новый проект
                    </CardContent>
                </Card>
            </div>

            <ModalBase
                hasClose={false}
                closeOnEsc={false}
                closeOnOverlayClick={false}
                onCancel={() => setModalStatus('none')}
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
