/*
  JSON - Javascript Object Notation.
  
  -Padrão de troca de armazenento de dados entre sistemas.
  -Padrão lógico Simples.
  -Leve para ser enviado e recebido.
  -Simples e fácil de entender.
  -Derivado do JavaScript, mas independente de linguagem.
  -Ultiliza chaves e valores.

*/

const user = {
    nome: "João",
    idade: 30,
    filhos: null,
    hobbies: ["Codar", "Fimes", "Séries", "Academia"],
    casado: true,
    empresas: {
        devclub: {
            fundada: 2010,
            colaboradores: 50
        },
        monster_app: {
            fundada: 2015,
            colaboradores: 30
        },
        atlas_corp: {
            fundada: 2018,
            colaboradores: 20
        },
        freelancer: {
            fundada: 2020,
            colaboradores: 1
        }
    }
}

const userJson = JSON.stringify(user)

const userJsonToJS = JSON.parse(userJson)
console.log(userJsonToJS)