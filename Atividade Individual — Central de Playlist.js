// Atividade Individual — Central de Playlists
// Curso: Programador de Sistemas | Aula 08 | 09/07/2026
// Tipo: Individual | Entrega: Arquivo .js executado com node
const prompt = require('prompt-sync')();

// Contexto
// Voce foi contratado como desenvolvedor junior por uma startup de streaming de musica.
// O sistema de gerenciamento de playlists ainda nao existe — voce precisa construi-lo do
// zero, usando JavaScript puro.
// Seu chefe deixou um bilhete na sua mesa:
// "Preciso de um sistema que gerencie a nossa biblioteca de musicas. Comeca
// simples e vai incrementando. Cada etapa que voce entregar ja tem valor. Boa
// sorte!"

// Etapas do Desafio
// Complete as etapas em ordem. Cada etapa concluida ja e uma entrega valida.
// Salve o arquivo como playlist_[seuNome].js e rode com node
// playlist_[seuNome].js

// Etapa 1 — A Lista Basica
// Monte uma playlist de musicas e execute as operacoes abaixo:
// === ETAPA 1 ===
// 1. Crie um array com pelo menos 5 titulos de musicas
const playlist = ["Casinha de sapê", "Moon river", "Many men", "Imagine", "Billie Jean"];
// 2. Adicione pelo menos 3 musicas com push()
playlist.push("Self control", "Bohemian Rhapsody", "blonde");
// 3. Exiba todas as musicas com um loop for...of
for (const musica of playlist) {
    console.log(musica);
}
// 4. Verifique se "Bohemian Rhapsody" esta na lista com includes()
if (playlist.includes("Bohemian Rhapsody")) {
    console.log("Musica encontrada!");
} else {
    console.log("Musica nao encontrada.");
}
// 5. Remova a ultima musica com pop() e exiba qual foi removida
const ultimaMusica = playlist.pop();
console.log(`Musica removida: ${ultimaMusica}`);
// 6. Adicione uma nova musica no INICIO da lista com unshift()
playlist.unshift("Purple Haze");
// 7. Exiba a playlist atualizada com for...of
for (const musica of playlist) {
    console.log(musica);
}

// === ETAPA 2 ===
console.log("Playlist Detalhada:");

// Cada musica deve ter: { titulo, artista, duracao, curtida }
// Exemplo:
// { titulo: "Blinding Lights", artista: "The Weeknd", duracao: "3:20", curtida: true }
// const playlistDetalhada = [
// adicione pelo menos 5 musicas aqui
// ];
// 1. Liste todas as musicas exibindo:
// "[titulo] - [artista] ([duracao])"

const playlistDetalhada = [
    {
        titulo: "Pyramids",
        artista: "Frank Ocean",
        duracao: "9:53",
        curtida: true
    },
    {
        titulo: "Mágico de Óz",
        artista: "Racionais Mc's",
        duracao: "7:36",
        curtida: false
    },
    {
        titulo: "Chove chuva",
        artista: "Jorge ben",
        duracao: "3:34",
        curtida: true
    },
    {
        titulo: "333",
        artista: "Matuê",
        duracao: "5:24",
        curtida: true
    },
    {
        titulo: "She",
        artista: "Tyler, The Creator",
        duracao: "3:51",
        curtida: false
    }
];

// 1. Liste todas as musicas exibindo:
// "[titulo] - [artista] ([duracao])"
for (const musica of playlistDetalhada) {
    console.log(`${musica.titulo} - ${musica.artista}(${musica.duracao})`);
}

console.log("------------------");
// 2. Procure uma musica pelo titulo usando for...of + if
// -> Se encontrar: exiba todos os dados dela
// -> Se nao encontrar: exiba "Musica nao encontrada."

const musicaProcurada = prompt("Digite o nome da musica que deseja procurar: ");
let encontrada = false;
for (const musica of playlistDetalhada) {
    if (musica.titulo === musicaProcurada) {
        console.log("Musica encontrada!");
        console.log(musica);
        encontrada = true;
        break;
    }
}
if (!encontrada) {
    console.log("Musica nao encontrada.");
}

console.log("------------------");
// 3. Liste APENAS as musicas curtidas (curtida === true) usando for...of + if
// -> Exiba "[titulo] - [artista]" para cada uma
console.log("Musicas Curtidas:");
for (const musica of playlistDetalhada) {
    if (musica.curtida) {
        console.log(`${musica.titulo} - ${musica.artista}`);
    }
}

console.log("------------------");
// 4. Conte quantas musicas foram curtidas usando for...of + if
// -> Use uma variavel contadora que começa em 0
// -> Exiba: "Total de musicas curtidas: X"
let totalCurtidas = 0;
for (const musica of playlistDetalhada) {
    if (musica.curtida) {
        totalCurtidas++;
    }
}
console.log(`Total de musicas curtidas: ${totalCurtidas}`);


// === ETAPA 3 ===
const filaDeReproducao = [];
// 1. Adicione 3 musicas na fila com push()
// (pode usar strings simples com o titulo)
filaDeReproducao = ["Jesus Chorou", "White Ferrari", "333"];

// 2. Exiba a fila atual com for...of
// console.log("------------------");
// console.log("Fila de Reprodução:");
// for (const musica of filaDeReproducao) {
//     console.log(musica);
// }
// 3. "Reproduza" a proxima musica da fila com shift()
// -> Exiba: "Reproduzindo: [titulo]"
// -> Faca isso 2 vezes
// 4. Exiba a fila apos as reproducoes
// 5. DESAFIO: encontre a musica com MAIS curtidas da playlistDetalhada...
// espera, todas tem true ou false. Entao: encontre a primeira musica

// Como consultar durante a atividade
// Priorize nessa ordem:
// Suas anotacoes e exercicios anteriores — e o melhor ponto de partida
// Documentacao e forums — MDN, Stack Overflow, W3Schools
// Ferramentas de IA — pode usar, mas com uma condicao: se voce nao conseguir
// explicar o que o codigo faz, nao coloque no arquivo
// Perguntar ao professor tambem e valido em qualquer momento.

// "Um programador que termina a Etapa 1 entendendo cada linha vale mais do que um que
// entrega a Etapa 3 sem saber o que escreveu."