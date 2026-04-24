let nome;
nome=prompt ("Olá caro aluno, informe seu nome")

let falta;
falta=prompt ("Okay, agora digite a quantidade de falta")

let nota1, nota2, nota3, nota4, media;
    
if (falta>=12) {
    alert("Aluno reprovado por falta")
} else {
    
      nota1=Number(prompt("digite sua nota primeira"))
      nota2=Number(prompt("digite sua nota segunda"))
      nota3=Number(prompt("digite sua nota terceira"))
      nota4=Number(prompt("digite sua nota quarta"))
      media=(nota1+nota2+nota3+nota4)/4
      if (media>7) {
        alert("aqui esta sua nota")
        alert(Math.round(media))
        alert("aprovado")
      } else {
        alert("aqui esta sua")
        alert(Math.round(media))
        alert("REPROVADO")
      }    
}  