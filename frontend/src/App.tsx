import { useState } from 'react'
import type { FormEvent } from 'react'
import Dashboard from './Dashboard'
import './Login.css'

const API_URL = 'http://localhost:8080'

function App() {
  const [criandoConta, setCriandoConta] = useState(false)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')
  const [aviso, setAviso] = useState('')

  function alternarFormulario() {
    setCriandoConta(!criandoConta)
    setErro('')
    setAviso('')
  }

  async function enviarFormulario(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()

    const dados = new FormData(evento.currentTarget)
    const email = String(dados.get('email') ?? '').trim()
    const senha = String(dados.get('senha') ?? '')
    const nome = String(dados.get('nome') ?? '').trim()
    const numTel = String(dados.get('numTel') ?? '').trim()

    setErro('')
    setAviso('')

    if (criandoConta && (!nome || !numTel)) {
      setErro('Preencha o nome e o telefone.')
      return
    }

    const rota = criandoConta ? '/produtores' : '/produtores/login'
    const corpo = criandoConta
      ? { nome, email, senha, numTel }
      : { email, senha }

    setCarregando(true)

    try {
      const resposta = await fetch(`${API_URL}${rota}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(corpo),
      })

      if (!resposta.ok) {
        if (resposta.status >= 500) {
          setErro('O servidor teve um problema. Tente novamente.')
        } else if (criandoConta) {
          setErro('Não foi possível criar a conta. Confira os dados e tente novamente.')
        } else {
          setErro('Não foi possível entrar. Confira o e-mail e a senha.')
        }
        return
      }

      if (criandoConta) {
        setCriandoConta(false)
        setAviso('Conta criada! Entre com o e-mail e a senha que você cadastrou.')
        return
      }

      const produtor: { nome: string } = await resposta.json()
      setAviso(`Olá, ${produtor.nome}! Você entrou no Pluvia.`)
    } catch {
      setErro('Não consegui completar a solicitação. Confira se o Spring Boot está rodando na porta 8080.')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <main className="login">
      <section className="login-apresentacao">
        <img
          className="login-logo"
          src="/logo-pluvia.png"
          alt="Pluvia"
          width={112}
          height={112}
        />

        <div className="login-introducao">
          <h1>Saiba quando a chuva vai faltar.</h1>
          <p>
            Acompanhe a previsão do tempo e o risco de estiagem na sua
            propriedade.
          </p>
        </div>

        <p className="login-rodape">
          Feito para pequenos produtores rurais.
        </p>
      </section>

      <section className="login-conteudo">
        <div className="login-cartao">
          <h2>{criandoConta ? 'Criar conta' : 'Entrar'}</h2>

          <form
            key={criandoConta ? 'cadastro' : 'login'}
            onSubmit={enviarFormulario}
          >
            {criandoConta && (
              <>
                <label htmlFor="nome">Nome completo</label>
                <input
                  id="nome"
                  name="nome"
                  autoComplete="name"
                  maxLength={100}
                  required
                />

                <label htmlFor="numTel">Telefone</label>
                <input
                  id="numTel"
                  name="numTel"
                  type="tel"
                  autoComplete="tel"
                  maxLength={15}
                  placeholder="(51) 99999-9999"
                  required
                />
              </>
            )}

            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={100}
              required
            />

            <label htmlFor="senha">Senha</label>
            <input
              id="senha"
              name="senha"
              type="password"
              autoComplete={criandoConta ? 'new-password' : 'current-password'}
              maxLength={255}
              required
            />

            <button type="submit" disabled={carregando}>
              {carregando ? 'Aguarde…' : criandoConta ? 'Criar conta' : 'Entrar'}
            </button>

            {erro && <p className="login-erro" role="alert">{erro}</p>}
            {aviso && <p className="login-sucesso" role="status">{aviso}</p>}
          </form>

          <p className="login-alternar">
            {criandoConta ? 'Já tem conta?' : 'Primeira vez no Pluvia?'}{' '}
            <button
              type="button"
              onClick={alternarFormulario}
              disabled={carregando}
            >
              {criandoConta ? 'Voltar para entrar' : 'Criar conta'}
            </button>
          </p>
        </div>
      </section>
    </main>
  )
}

export default App