let nomeHeroina= "Little Ana"
let nivelXp= 12.000

let xp= "Ferro"
if (nivelXp < 1.000) {
    xp= "Ferro"
} else if (nivelXp >= 1.001 && nivelXp < 2.000) {
    xp= "Bronze"
} else if (nivelXp >= 2.001 && nivelXp < 5.000) {
    xp= "Prata"
} else if (nivelXp >= 5.001 && nivelXp < 7.000) {
    xp= "Ouro"
} else if (nivelXp >= 7.001 && nivelXp < 8.000) {
    xp= "Platina"
} else if (nivelXp >= 8.001 && nivelXp < 9.000) {
    xp= "Ascendente"
} else if (nivelXp >= 9.001 && nivelXp < 10.000) {
    xp= "Imortal"
} else {
    xp= "Radiante"
}

console.log(`A Heroína de nome ${nomeHeroina} está no nível XP de ${xp}`)