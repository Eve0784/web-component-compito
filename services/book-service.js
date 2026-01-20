export class BookService {
 
  constructor() {
    this.apiUrl = 'https://gutendex.com/books/'
  }
  getBooks() {
    return fetch(this.apiUrl)
      .then(resp => resp.json())
      .then(result => result);
      
  }
}