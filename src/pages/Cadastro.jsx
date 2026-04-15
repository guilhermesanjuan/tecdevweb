import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { useNavigate } from "react-router-dom";

const asciiCadastro = `
                    ⣀⡄⠀⠀⠀⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠐⢿⠓⠀⢀⡴⡏⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠹⡒⠤⣀⡀⠀⢀⡴⠋⢠⠇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠱⡀⠀⠉⠑⠋⠀⠀⣸⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⢱⡄⠀⠀⠀⠀⠀⠉⠒⠤⣀⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⡴⠋⠀⠀⠀⠀⠀⠀⠀⠀⢀⣀⣈⠵⠦⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⢀⡤⠋⣀⣀⣀⣤⠀⠀⠀⢰⠋⠉⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠈⠉⠁⠀⠀⠀⠀⢧⠀⠀⡏⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⢐⣶⣆⠀⠀⢠⠈⢇⢰⠃⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⠀⠀⠀⠀⠀⣰⡄⠀⠀⠀
⠀⠈⠙⠀⠀⠀⣏⣧⠈⠟⠀⠀⠀⠀⠀⠀⠽⡿⠆⠀⠀⠀⠀⠀⢀⣿⣿⣦⣶⣶⠟
⠀⠀⠀⠀⣀⣸⣿⣯⢧⠤⢤⣤⣴⠦⠀⠀⠀⠁⠀⠀⠛⠿⣿⣿⣿⣿⣿⡁⠀⠀⠀
⠀⠙⠯⡻⣿⣿⣿⣿⣿⣿⡿⠟⠁⠀⠰⣄⣠⡇⠀⠀⠀⠀⢸⣿⡿⠛⠛⠿⣆⠀⠀
⠀⠀⠀⠈⢻⣿⣿⣿⣿⣿⠁⠀⠀⠀⣠⢿⣿⠟⠒⠀⠀⠀⠸⠊⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⡾⣿⠿⠺⢝⡯⢧⠀⠀⠀⠀⠀⠻⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⢼⠓⠁⠀⠀⠀⠉⠺⠆⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡜⠈⡇⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠙⢟⡒⠒⠛⠁⠀⠘⠒⠒⢲⡶⠂⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣤⡆⠀⠈⢢⠀⠀⠀⠀⡤⠚⠁⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠻⠉⠀⢠⠇⢀⡤⣀⠀⢳⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡿⠊⠁⠀⠈⠳⣼⡄⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠉⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢰⡄⠀⣀⠀⠀⢀⣄⡀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠶⢾⣿⣟⠁⠀⠀⠺⡟⠃
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⡏⢉⠓⠀⠀⠀⠀⠀
`;

export default function Cadastro() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [nome, setNome] = useState("");
  const [sobrenome, setSobrenome] = useState("");
  const [nascimento, setNascimento] = useState("");
  const [mensagem, setMensagem] = useState("");
  const navigate = useNavigate();

  async function handleCadastro() {
    try {
      const credencial = await createUserWithEmailAndPassword(auth, email, senha);
      const uid = credencial.user.uid;

      await setDoc(doc(db, "usuarios", uid), {
        uid,
        nome,
        sobrenome,
        nascimento,
        email,
      });

      setMensagem("Cadastro realizado com sucesso! (ﾉ◕ヮ◕)ﾉ*:･ﾟ✧");
      setTimeout(() => navigate("/login"), 1500);
    } catch (erro) {
      setMensagem("Erro ao cadastrar: " + erro.message);
    }
  }

  return (
    <div style={styles.container}>
      <pre style={styles.ascii}>{asciiCadastro}</pre>
      <div style={styles.card}>
        <h1 style={styles.titulo}>Cadastro (◕‿◕✿)</h1>
        <input style={styles.input} placeholder="Nome" value={nome} onChange={e => setNome(e.target.value)} />
        <input style={styles.input} placeholder="Sobrenome" value={sobrenome} onChange={e => setSobrenome(e.target.value)} />
        <input style={styles.input} placeholder="E-mail" value={email} onChange={e => setEmail(e.target.value)} />
        <input style={styles.input} placeholder="Senha" type="password" value={senha} onChange={e => setSenha(e.target.value)} />
        <input style={styles.input} placeholder="Data de nascimento" type="date" value={nascimento} onChange={e => setNascimento(e.target.value)} />
        <button style={styles.botao} onClick={handleCadastro}>Cadastrar ✦</button>
        {mensagem && <p style={styles.mensagem}>{mensagem}</p>}
        <p style={styles.link} onClick={() => navigate("/login")}>Já tem conta? Fazer login →</p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f9a8d4, #c4b5fd, #818cf8)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Segoe UI', sans-serif",
    position: "relative",
  },
  ascii: {
    position: "fixed",
    bottom: 10,
    right: 10,
    fontSize: "0.55rem",
    color: "#4c1d95",
    opacity: 0.5,
    lineHeight: 1.2,
    pointerEvents: "none",
  },
  card: {
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(12px)",
    borderRadius: "20px",
    padding: "2.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "0.8rem",
    width: "100%",
    maxWidth: "380px",
    boxShadow: "0 8px 32px rgba(139,92,246,0.3)",
    border: "1px solid rgba(255,255,255,0.3)",
  },
  titulo: {
    color: "#fff",
    textAlign: "center",
    marginBottom: "0.5rem",
    fontSize: "1.6rem",
    textShadow: "0 2px 8px rgba(0,0,0,0.2)",
  },
  input: {
    padding: "0.7rem 1rem",
    borderRadius: "10px",
    border: "none",
    background: "rgba(30,0,60,0.4)",
    color: "#fff",
    fontSize: "0.95rem",
    outline: "none",
  },
  botao: {
    padding: "0.75rem",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #a855f7, #6366f1)",
    color: "#fff",
    fontSize: "1rem",
    cursor: "pointer",
    marginTop: "0.3rem",
    fontWeight: "bold",
    letterSpacing: "0.05em",
  },
  mensagem: {
    color: "#fff",
    textAlign: "center",
    fontSize: "0.9rem",
  },
  link: {
    color: "#e9d5ff",
    textAlign: "center",
    fontSize: "0.85rem",
    cursor: "pointer",
    marginTop: "0.3rem",
  },
};