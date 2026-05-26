import './App.css';
import {
  CardContador,
  CardLike,
  CardTexto,
  CardCor,
  CardNome,
  CardTitulo,
  CardConsole,
  CardCarregamento
} from './Components/Card';

function App() {
  return (
    <div className="app">
      <CardContador />
      <CardLike />
      <CardTexto />
      <CardCor />
      <CardNome />
      <CardTitulo />
      <CardConsole />
      <CardCarregamento />
    </div>
  );
}

export default App;