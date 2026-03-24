class MemoryGame {
  constructor(cards) {
    this.cards = cards;
    this.pickedCards = [];
    this.pairsClicked = 0;
    this.pairsGuessed = 0;
    // add the rest of the class properties here
  }

  shuffleCards() {
    // ... write your code here
    let cardsLength = this.cards.length - 1;
    
    while(cardsLength) {
      let randomIndex = Math.floor(Math.random() * cardsLength);
      let temp = this.cards[cardsLength]
      this.cards[cardsLength] = this.cards[randomIndex];
      this.cards[randomIndex] = temp;
      cardsLength--;
    }
  }

  checkIfPair(card1, card2) {
    // ... write your code here
    this.pairsClicked += 1;
    if (card1.dataset.cardName === card2.dataset.cardName) {
      this.pairsGuessed += 1;
      return true
    } 
    return false;
    
  }

  checkIfFinished() {
    // ... write your code here
    console.log(this.cards)
    return this.cards.length/2 === this.pairsGuessed;
    
  } 
  
}
