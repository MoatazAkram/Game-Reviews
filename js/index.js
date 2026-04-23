
import { GamesService } from "./games.module.js";
import { UI } from "./ui.module.js";



//  function showLoader(){
//    loader.classList.remove('d-none')
//  }
// function hideLoader(){
//   loader.classList.add('d-none')
// }

//  closeBtn.addEventListener('click', ()=>{
//     allDetails.classList.add('d-none')
//     gamesData.classList.remove('d-none')
//     nav.classList.remove('d-none')
//     navBg.classList.remove('d-none')
//     mainContainer.classList.add('my-5')
//  })

//  links.forEach((link) =>{
//     link.addEventListener('click', ()=>{
//         links.forEach((item) => item.classList.remove('active'))
//         link.classList.add('active')
//     })
//  })
 
//  links.forEach((link)=>{
//     link.addEventListener('click', async (e)=>{
//         showLoader()
//          let category = e.target.dataset.category
//          const data = await getGames(category)
//          displayGames(data)
//          hideLoader()
//     })
//  })

//  gamesData.addEventListener('click', async (e)=>{
//     const card = e.target.closest('.card')
//     if(card){
//         const id = card.dataset.id
//         detailsData.innerHTML = ``
//         showLoader()
//         const data = await getDetails(id)
//         hideLoader()
//         allDetails.classList.remove('d-none')
//         gamesData.classList.add('d-none')
//         nav.classList.add('d-none')
//        navBg.classList.add('d-none')
//        mainContainer.classList.remove('my-5')
//         displayDetails(data)
//     }
//  })
 

// async function init(category){
//     loader.classList.remove('d-none')
//     const data = await getGames(category)
//     displayGames(data)
//     loader.classList.add('d-none')
// }

// init("mmorpg")

class App{
      constructor(){
         this.api = new GamesService()
         this.ui = new UI()

 this.gamesData = document.getElementById('gamesData')
 this.links = document.querySelectorAll('a[data-category]')
 this.nav = document.getElementById('nav')
 this.navBg = document.getElementById('navBg')
 this.mainContainer = document.getElementById('mainContainer')
 this.closeBtn = document.getElementById('closeBtn')
 this.allDetails = document.getElementById('allDetails')
 this.detailsData = document.getElementById('detailsData')

 this.init()

      }

      init(){
         this.loadGames("mmorpg")
         this.events()
      }


      async loadGames(category){
         this.ui.showLoader() 
         const data = await this.api.getGames(category)
         this.ui.displayGames(data)
         this.ui.hideLoader()
      }

     async loadDetails(id){
         this.ui.showLoader() 
         const data = await this.api.getDetails(id)
         this.ui.displayDetails(data)
         this.ui.hideLoader()
      }

      events(){
         this.links.forEach((link) => {
            link.addEventListener('click', (e) => {
               this.links.forEach(item => item.classList.remove('active'))
               link.classList.add('active')

               this.loadGames(e.target.dataset.category)
            })
         })
         this.gamesData.addEventListener('click', (e)=>{
            const card = e.target.closest('.card')
            if(card){
               const id = card.dataset.id
               this.loadDetails(id)
               this.allDetails.classList.remove('d-none')
               this.gamesData.classList.add('d-none')
               this.nav.classList.add('d-none')
               this.navBg.classList.add('d-none')
               this.mainContainer.classList.remove('my-5')
            }
         })
         this.closeBtn.addEventListener('click', ()=>{
            this.allDetails.classList.add('d-none')
            this.gamesData.classList.remove('d-none')
            this.nav.classList.remove('d-none')
            this.navBg.classList.remove('d-none')
            this.mainContainer.classList.add('my-5')
         })
      }
}

new App()