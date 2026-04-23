
//  export async function getGames(category = "mmorpg"){

//     const options = {
// 	method: 'GET',
// 	headers: {
// 		'x-rapidapi-key': '37b48ea09amsh1864aa7c13d49b9p127c6fjsn1ba38c495f5f',
// 		'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com',
// 		'Content-Type': 'application/json'
// 	}
// };

//     try {
//         const api = await fetch (`https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`, options);
//         const response = await api.json()
//         console.log(response);
//         return response;
        
//     } catch (error) {
//         console.log(error);
        
//     }
// }
// export async function getDetails(id){
//     const options = {
// 	method: 'GET',
// 	headers: {
// 		'x-rapidapi-key': '37b48ea09amsh1864aa7c13d49b9p127c6fjsn1ba38c495f5f',
// 		'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com',
// 		'Content-Type': 'application/json'
// 	}
// };

// try {
//     const api = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`, options);
//     const response = await api.json()
//     console.log(response);
//     return response
    
// } catch (error) {
//     console.log(error);
// }
// }

export class GamesService {
    constructor(){
        this.baseURL = 'https://free-to-play-games-database.p.rapidapi.com/api'
        this.options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '37b48ea09amsh1864aa7c13d49b9p127c6fjsn1ba38c495f5f',
		'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com',
		'Content-Type': 'application/json'
	}
    }
}

async getGames(category = "mmorpg"){
    const res = await fetch(`${this.baseURL}/games?category=${category}`, this.options)
    return await res.json();
}
async getDetails(id){
    const res = await fetch(`${this.baseURL}/game?id=${id}`, this.options)
    return await res.json();
}

}






