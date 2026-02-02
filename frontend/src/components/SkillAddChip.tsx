import type { FC } from 'react'

import { IconPlus } from '@salutejs/plasma-icons'
import { TextField } from '@salutejs/plasma-web'
import { useState } from 'react'

const SkillAddChip: FC<{
    onAdded: (skillText: string) => void,
}> = ({ onAdded }) => {
    const [isFocused, setIsFocused] = useState<boolean>(false)
    const [skillText, setSkillText] = useState<string>('')

    function addSkill(): void {
        if (skillText.trim()) {
            onAdded(skillText)
            setSkillText('')
        }
    }

    return (
        <TextField
            placeholder={isFocused ? 'Enter для добавления' : ''}
            appearance="clear" size="s" value={skillText}
            onChange={e => setSkillText(e.target.value)}
            onKeyUp={(e) => { if (e.key === 'Enter') { addSkill() } }}
            style={{
                width: isFocused ? 'auto' : '40px',
                padding: '0 8px',
                boxShadow: 'inset 0 0 0 2px #999',
                borderRadius: 9999,
            }}
            contentLeft={(
                <button
                    type="button"
                    style={{
                        appearance: 'none',
                        height: 40,
                        padding: 0,
                        color: 'inherit',
                        background: 'transparent',
                        border: 'none',
                    }}
                    onClick={addSkill}
                >
                    <IconPlus
                        color="auto" style={{ marginTop: 4, marginInlineEnd: 4 }}
                    />
                </button>
            )}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
        />
    )
}

export default SkillAddChip
