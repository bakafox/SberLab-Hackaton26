export function stringToRGB(str: string): string {
    let hash = 0

    if (str.length === 0) {
        return 'rgb(0, 0, 0)'
    }

    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash)
        hash = hash & hash
    }

    const rgb = [0, 0, 0]
    for (let i = 0; i < 3; i++) {
        rgb[i] = (hash >> (i * 41)) & 255
    }
    return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`
}

export function stringToRGBA(str: string, a: number): string {
    const strInRGB = stringToRGB(str)

    return strInRGB.replace('rgb', 'rgba').replace(')', `, ${a})`)
}

export function getActivityStatus(activity: number): string {
    return activity === 0.0
        ? 'Проект только стартовал!'
        : activity < 0.2
            ? 'Вероятно, заброшено'
            : activity < 0.3
                ? 'Малоактивный проект'
                : activity < 0.4
                    ? 'Перспективный проект'
                    : activity < 0.5
                        ? 'Активный проект'
                        : 'Трендовый проект!'
}
