
// import { getGames } from "./games.module.js";
// import { getDetails } from "./games.module.js";




// export function displayGames(response){
//     let gamesBox = ``
//     response.forEach((game)=>{
//         gamesBox += `        <div class="col">
//                    <div class="card h-100" data-id = "${game.id}">
//                         <div class="card-body">
//                             <div class="card-image">
//                                 <img class="object-fit-cover w-100 h-100" src="${game.thumbnail}" alt="${game.title}">
//                             </div>
//                             <div class="card-top d-flex justify-content-between align-items-center">
//                                 <h3>${game.title}</h3>
//                                 <span class="p-2">Free</span>
//                             </div>
//                             <div class="card-mid text-center">
//                                 <p class="card-mid">${game.short_description}</p>
//                             </div>
//                             <div class="card-footer d-flex justify-content-between">
//                                 <span>${game.genre}</span>
//                                 <span>${game.platform}</span>
//                             </div>
//                     </div>
//                 </div>
//              </div>  `
//     })
//     gamesData.innerHTML = gamesBox
// }


// export function displayDetails(response){
//     let detailsBox = ``

//         detailsBox += ` 
//             <div class="col-md-4">
//               <img class="w-100" src="${response.thumbnail}" alt="${response.title}" />
//             </div>
//             <div class="col-md-8">
//               <h3>Title: ${response.title}</h3>
//               <p>
//                 Category:
//                 <span>${response.genre}</span>
//               </p>
//               <p>
//                 Platform:
//                 <span>${response.platform}</span>
//               </p>
//               <p>
//                 Status:
//                 <span>${response.status}</span>
//               </p>
//               <p class="small">
//               ${response.description}
//               </p>
//               <a href = "${response.game_url}" class="btn btn-outline-warning" id="showBtn" target="_blank">Show Game</a>
//             </div>
//          `
//     detailsHeader.classList.remove('d-none')
//     detailsData.innerHTML = detailsBox
// }

export class UI{
    constructor(){
        this.gamesData = document.getElementById('gamesData')
        this.detailsData = document.getElementById('detailsData')
        this.detailsHeader = document.getElementById('detailsHeader')
        this.loader = document.getElementById('loader')
    }
    displayGames(data){
        let gamesBox = ``
          data.forEach((game)=>{
        gamesBox += `        <div class="col">
                   <div class="card h-100" data-id = "${game.id}">
                        <div class="card-body">
                            <div class="card-image">
                                <img class="object-fit-cover w-100 h-100" src="${game.thumbnail}" alt="${game.title}">
                            </div>
                            <div class="card-top d-flex justify-content-between align-items-center">
                                <h3>${game.title}</h3>
                                <span class="p-2">Free</span>
                            </div>
                            <div class="card-mid text-center">
                                <p class="card-mid">${game.short_description}</p>
                            </div>
                            <div class="card-footer d-flex justify-content-between">
                                <span>${game.genre}</span>
                                <span>${game.platform}</span>
                            </div>
                    </div>
                </div>
             </div>  `
    })
    this.gamesData.innerHTML = gamesBox
        
    }

     displayDetails(game){

        this.detailsHeader.classList.remove('d-none')

        this.detailsData.innerHTML = ` 
            <div class="col-md-4">
              <img class="w-100" src="${game.thumbnail}" alt="${game.title}" />
            </div>
            <div class="col-md-8">
              <h3>Title: ${game.title}</h3>
              <p>
                Category:
                <span>${game.genre}</span>
              </p>
              <p>
                Platform:
                <span>${game.platform}</span>
              </p>
              <p>
                Status:
                <span>${game.status}</span>
              </p>
              <p class="small">
              ${game.description}
              </p>
              <a href = "${game.game_url}" class="btn btn-outline-warning" id="showBtn" target="_blank">Show Game</a>
            </div>
         `
}


    showLoader(){
        this.loader.classList.remove('d-none') 
    } 
    hideLoader(){
        this.loader.classList.add('d-none')
    }
}
