import { defineStore } from 'pinia'
import axios from 'axios'

export const useFortuneStore = defineStore('result', {
  state: () => ({
      result: '',
      score:0,
      message: '',
      color: '',
      item: '',
      direction: '',
      today: '',
      sumscore: 0
  }),

  getters: {
        totalScore: (state) => {
          return (state.sumscore) =  state.sumscore + state.score
        }
  },

  actions: {
    async getFortune() {

        try {
          const res =await axios.get('https://narrow-moth-43.deno.dev/omikuji?name=onamae')
          
          this.result=res.data.result
          this.score=res.data.score
          this.message=res.data.message
          this.color=res.data.lucky.color
          this.item=res.data.lucky.item
          this.direction=res.data.lucky.direction
          this.today=res.data.jst_today

          this.sumscore=this.totalScore(state)

          } catch (error) {
        console.error('情報の取得に失敗しました', error)
        console.error(res.data)
      }

    }
    ,
    
    reset() {
      this.$reset()
    }

    // reset(){
    //       this.result= ''
    //       this.score=0
    //       this.message= ''
    //       this.color= ''
    //       this.item= ''
    //       this.direction= ''
          
    //       this.sumscore=0
    // }

  }
 }
)