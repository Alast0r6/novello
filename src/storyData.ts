export interface Choice {
    text: string;
    nextSceneId: string;
}
export interface Scene {
    text: string;
    choices: Choice[];
}

export const story: Record<string, Scene> = {
    start: {
        text: 'Ты стоишь перед старым маяком. Дверь приоткрыта, а изнутри доносится тихое гудение.',
        choices: [
            { text: 'Войти внутрь', nextSceneId: 'inside'},
            { text: 'Развернуться и уйти', nextSceneId: 'badEnding'},
        ],
    },
    inside: {
        text: 'На каменном столе лежит светящийся компас. Стрелка дрожит и указывает прямо на тебя.',
        choices: [
            { text: 'Взять компас', nextSceneId: 'goodEnding'},
            { text: 'Не трогать и уйти', nextSceneId: 'badEnding'},
        ],
    },
    goodEnding: {
        text: 'Компас оживает в твоих руках и открывает путь к тайной бухте. Отличная концовка!',
        choices: [],
    },
    badEnding: {
        text: 'Ты уходишь ни с чем, так и не узнав тайну маяка. Конец истории.',
        choices: [],
    }

}

