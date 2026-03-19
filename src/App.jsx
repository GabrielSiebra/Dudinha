import React, { useState } from 'react';
import './App.css';

function App() {
  const frases = [
    "Oi, meu amor!",
    "Hoje senti a sua falta como nunca senti antes",
    "Fiquei pensando sobre a 'conversa' que tivemos ontem, e realmente eu deveria lhe tratar muito melhor",
    "Entendi a sua posição sobre receber sem precisar pedir, é sobre se sentir amada e cuidada",
    "Desde que me falou que esperava receber o buquê na formatura eu fiquei me sentindo mal por não ter feito, não porque você reclamou mas porque eu deveria ter a ação de ter lhe presenteado, nem que fosse com uma unidade de rosa",
    "Tenho a intenção de encher um jardim de flores para você, das mais variadas cores",
    "A vida está passando e por isso mesmo tenho que aproveitar cada segundo com você",
    "O roteiro para a nossa comemoração de 1 ano já está escolhido a um tempo, sei exatamente o que fazer. Desde o dia 22/03/2025 eu já estava ansioso por esse momento",
    "Os presentes já foram decididos a uns meses, as vezes aparecem novas ideias",
    "Um presente efêmero, um presente para eternizar momentos e outro com durabilidade de 400 a 500 anos",
    "Quer spoiler?",
    "Essa semana um cliente e amigo me mostrou uma impressão 3d que fez...",
    "Quando algo lhe incomodar quero que se sinta tranquila para dividir comigo",
    "Quero que você sinta que é especial, você é a pessoa que eu quero dividir a minha vida!"
  ];

  const [indiceAtual, setIndiceAtual] = useState(0);

  const passarFrase = () => {
    if (indiceAtual < frases.length) {
      setIndiceAtual(indiceAtual + 1);
    }
  };

  const mostrarBuque = indiceAtual === frases.length;

  return (
    <div className="container-principal">
      <div className="cartao">
        {!mostrarBuque ? (
          <>
            <h2 className="texto-frase">{frases[indiceAtual]}</h2>
            <button className="botao-proximo" onClick={passarFrase}>
              Próxima ❤️
            </button>
          </>
        ) : (
          <div className="tela-final">
            <span className="buque" role="img" aria-label="buquê de rosas">
              💐
            </span>
            <h2>Para Eduarda Celina Lima da Silva, a minha mulher maravilha!</h2>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;