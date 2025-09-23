import './App.css';
import Board from './Board';

const App = () => {

  return (
    <div className="App">
      <h1>Next Move Recommendations Board</h1>
      <h2>The following contains our recommendations for some fun board games to try</h2>
      <Board></Board>
    </div>
  )
}

export default App