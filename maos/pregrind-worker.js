/* Cria as perguntas em segundo plano, para a tela não travar */
import { gera } from "./pregrind-gera.js";
onmessage = async (e) => { const { jogo, formato, n, om } = e.data; try { for await (const m of gera(jogo, formato, n, om)) postMessage({ m }); postMessage({ fim: 1 }); } catch (x) { postMessage({ erro: String(x) }); } };
