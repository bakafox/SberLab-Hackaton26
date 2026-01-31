import type { FC } from 'react'
import type { ProjectPublic } from '@/types/projects'
import { Card, CardContent, Divider } from '@salutejs/plasma-web'
import { stringToRGBA } from '@/strToRGB'
import styles from './Cards.module.css'
import SkillChips from './SkillChips'

interface Props {
    projectData: ProjectPublic,
    onExpand: () => void,
}

function getActivityStatus(activity: number): string {
    return activity === 0.0
        ? 'Проект только стартовал!'
        : activity < 0.2
            ? 'Вероятно, заброшено.'
            : activity < 0.4
                ? 'Малоактивный проект'
                : activity < 0.6
                    ? 'Перспективный проект'
                    : activity < 0.8
                        ? 'Активный проект'
                        : 'Очень активый проект!'
}

const ExploreCard: FC<Props> = ({
    projectData,
    onExpand,
}) => {
    return (
        <Card
            tabIndex={0} orientation="vertical"
            className={styles['card-outer']}
        >
            <CardContent
                orientation="vertical"
                className={styles['card-start']}
                style={{ background: `linear-gradient(
                    ${stringToRGBA(projectData.name, 0.35)}, ${stringToRGBA(projectData.name, 0.5)}
                )` }}
                onClick={onExpand}
            >
                <header>
                    <h2>
                        {
                            projectData.name.length > 28
                                ? `${projectData.name.slice(0, 28)}…`
                                : projectData.name
                        }
                    </h2>
                </header>

                <div>
                    <>
                        <small>Мы&nbsp;ищем:</small>
                        {projectData.specsNeeded.map(skill => (
                            <SkillChips
                                key={skill} label={skill} selected={true}
                            />
                        ))}
                    </>
                </div>
            </CardContent>

            <Divider />

            <CardContent
                orientation="vertical"
                className={styles['card-end']}
            >
                <i>{getActivityStatus(projectData.activity)}</i>

                {projectData.isForDiploma && (<b>Дипломная работа</b>)}

                {projectData.isPendingReq && (<b>Ожидание принятия заявки…</b>)}
            </CardContent>
        </Card>
    )
}

export default ExploreCard
