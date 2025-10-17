import { useState } from 'react';

function App() {
  const [isLogged, setIsLogged] = useState(false);

  const doLogin = () => setIsLogged(true);
  const doLogout = () => setIsLogged(false);


  return (
    <>
      {isLogged ? <div>Seja Bem-Vindo, Fulano de Tal!! <a href="#" onClick={doLogout}>Clique AQUI para sair!</a></div> : <div>Faça seu login, <a href="#" onClick={doLogin}>clique AQUI!</a></div>}
    </>
  )
}

export default App
