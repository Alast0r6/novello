import { useState } from 'react';
import { story } from './storyData';

function App() {
  const [currentSceneId, setCurrentSceneId] = useState('start');
  const currentScene = story[currentSceneId];

  return (
    <div>
      <h1>Novello</h1>
      <p>{currentScene.text}</p>

      <div>
        {currentScene.choices.map((choice) => (
          <button
            key={choice.text}
            onClick={() => setCurrentSceneId(choice.nextSceneId)}
          >
            {choice.text}
          </button>
        ))}

        {currentScene.choices.length === 0 && (<button onClick={() => setCurrentSceneId('start')}>
          Начать заново
        </button>)}
      </div>
    </div>
  );
}

export default App;