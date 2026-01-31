import type { FC } from 'react'
import { Button } from '@salutejs/plasma-web'
import { stringToRGBA } from '@/strToRGB'

const SkillChips: FC<{
    label: string,
    selected?: boolean,
    onSelect: () => void,
}> = ({ label, selected, onSelect }) => {
    return (
        <Button
            key={label} text={label}
            size='s' pin="circle-circle"
            style={{ backgroundColor: stringToRGBA(label, selected ? 1 : 0.4) }}
            view={selected ? 'black' : 'white'}
            onClick={onSelect}
        />
    )
}

export default SkillChips
