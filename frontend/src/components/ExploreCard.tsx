import type { FC } from 'react'
import type { ProjectPublic } from '@/types/projects'
import { Card, CardContent, Divider } from '@salutejs/plasma-web'
import { getActivityStatus, stringToRGBA } from '@/utils'
import styles from './Cards.module.css'
import SkillChips from './SkillChips'

interface Props {
    projectData: ProjectPublic,
    onSelect: () => void,
}

const ExploreCard: FC<Props> = ({
    projectData,
    onSelect,
}) => {
    return (
        <Card
            tabIndex={0} orientation="vertical"
            className={styles['card-outer']}
            onClick={onSelect}
        >
            <CardContent
                orientation="vertical"
                className={styles['card-inner']}
                style={{ background: `linear-gradient(
                    ${stringToRGBA(projectData.name, 0.45)}, ${stringToRGBA(projectData.name, 0.65)}
                )` }}
            >
                <header>
                    <h2>
                        {
                            projectData.name.length > 46
                                ? `${projectData.name.slice(0, 46)}…`
                                : projectData.name
                        }
                    </h2>
                </header>

                <i>{getActivityStatus(projectData.activity)}</i>

                {projectData.isForDiploma && (<b>Дипломная работа</b>)}

                {projectData.isPendingReq && (<b>Ожидание принятия заявки…</b>)}

                <Divider view="dark" />

                <div className={styles['card-specs']}>
                    <small>Мы&nbsp;ищем:</small>
                    {projectData.specsNeeded.map(skill => (
                        <SkillChips
                            key={skill}
                            label={skill} selected={true} size="s"
                        />
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}

export default ExploreCard
