import type { FC } from 'react'

import { Button } from '@salutejs/plasma-web'
import { stringToRGBA } from '@/utils'

const SkillChips: FC<{
    label: string,
    selected?: boolean,
    onSelect?: () => void,
    disabled?: boolean,
    size: 'l' | 's',
}> = ({ label, selected, onSelect, disabled = false, size }) => {
    return (
        <Button
            key={label} text={label}
            size={size === 'l' ? 's' : 'xxs'} pin="circle-circle"
            style={{ backgroundColor: stringToRGBA(label, selected ? 1 : 0.33) }}
            view={selected ? 'black' : 'white'}
            onClick={onSelect}
            disabled={disabled}
        />
    )
}

export default SkillChips
