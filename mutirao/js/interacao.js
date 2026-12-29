// ===== O que a tecla E (ou o botão Usar) vai fazer =====
// Antes, a primeira coisa da lista ganhava sempre (morador, placa, ponto de ônibus...), mesmo com um foco de mosquito
// ou um lixo bem na frente. Agora juntamos tudo o que está ao alcance e escolhemos pelo que a pessoa está OLHANDO
// e pela distância. Tarefas do mutirão (lixo, água parada, armadilha) ganham empate das placas e conversas.
import { R } from "./motor.js";
import { G } from "./estado.js";
import * as NPC from "./npcs.js";
import * as DES from "./desafios.js?v=2";
import { todosInteresse, mexerEspecial } from "./vivo.js?v=2";

const dir = { x: 0, z: -1 };
function olhar() {
  try { const v = R.cam.getWorldDirection(R.cam.position.clone()); const l = Math.hypot(v.x, v.z) || 1; dir.x = v.x / l; dir.z = v.z / l; } catch { }
  return dir;
}
export function candidatos() {
  if (G.dirigindo) return [];
  return [...DES.todosPerto(), ...NPC.todosPerto(), ...todosInteresse()];
}
// nota menor = mais provável de ser o que a pessoa quer
function nota(c, d) {
  const dx = c.X - G.eu.x, dz = c.Z - G.eu.z, l = Math.hypot(dx, dz) || 0.001;
  const frente = l < 0.8 ? 1 : (dx * d.x + dz * d.z) / l;          // 1 = bem na frente, -1 = atrás
  let n = c.d * (1.7 - frente);                                      // olhar pesa tanto quanto chegar perto
  if (c.fonte === "des") n *= 0.6;                                   // tarefa do mutirão tem prioridade
  if (frente < -0.2 && c.d > 1.2) n += 3;                            // coisa às costas só se estiver colada
  return n;
}
export function escolher() {
  const l = candidatos(); if (!l.length) return null;
  const d = olhar(); let best = null, bn = 1e9;
  for (const c of l) { const n = nota(c, d); if (n < bn) { bn = n; best = c; } }
  return best;
}
// executa; devolve true se algo foi feito
export function executar(c, abrirCarta) {
  if (!c) return false;
  if (c.fonte === "des") return DES.interagir(c);
  if (c.fonte === "npc") return NPC.interagir(abrirCarta, c);
  if (c.fonte === "vivo") return mexerEspecial(null, c);
  return false;
}
