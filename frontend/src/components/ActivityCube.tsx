import type { FC } from 'react'

import { Tooltip } from '@salutejs/plasma-web'

interface ActivityCubeProps {
    offset: number, // Дней от сегодня (0 = сегодня)
    value: number,
    size?: 'm' | 'l',
}

function clamp(v: number, min = 0, max = 1): number {
    return Math.min(max, Math.max(min, v))
}

function interpolateColor(t: number): string {
    if (t === 0) {
        return `rgb(222, 222, 222)`
    }

    const rgbFrom = { r: 156, g: 219, b: 165 }
    const rgbTo = { r: 22, g: 64, b: 36 }
    const k = clamp(t)

    const r = Math.round(rgbFrom.r + (rgbTo.r - rgbFrom.r) * k)
    const g = Math.round(rgbFrom.g + (rgbTo.g - rgbFrom.g) * k)
    const b = Math.round(rgbFrom.b + (rgbTo.b - rgbFrom.b) * k)
    return `rgb(${r}, ${g}, ${b})`
}

function getDateByOffset(offset: number): Date {
    const d = new Date()
    d.setDate(d.getDate() - offset)
    return d
}

const ActivityCube: FC<ActivityCubeProps> = ({
    offset,
    value,
    size = 'm',
}) => {
    const date = getDateByOffset(offset)

    const cubeSize = (size === 'l') ? 48 : 36
    const backgroundColor = interpolateColor(value)

    const tooltipText = `${date.toLocaleDateString()} — ${value.toFixed(4)} активности`

    const cube = (
        <div
            style={{
                width: cubeSize,
                height: cubeSize,
                backgroundColor,
                cursor: 'default',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            { size === 'l' && (
                <span>{value.toFixed(2)}</span>
            )}
        </div>
    )

    return (
        <Tooltip
            target={cube}
            text={tooltipText}
            placement="top"
            hasArrow
            trigger="hover"
            hoverTimeout={0}
        />
    )
}

export default ActivityCube
