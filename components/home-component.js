import { BookService } from "../services/book-service.js";

class HomeComponent extends HTMLElement {

    constructor(){
        super();
        this.shadow = this.attachShadow({ mode: 'open' });
    }

    connectedCallback(){

        const style = document.createElement('style');
        style.textContent = `
            .card-container {
                display: flex;
                flex-wrap: wrap;
                max-width: 100vw;
                overflow: auto;
                //max-height: 100vh;
                height: 400px
                flex: 1;
                justify-content: center;
                gap:10px;
                margin: 10px 0px 10px 0px;
               
            }
        `;
        this.shadow.appendChild(style);

        const container = document.createElement('div');
        container.classList.add('card-container');

        const service = new BookService();
        service.getBooks().then(data => {
            const books =data.results;
            // console.log('books data: ', booksdata);
            
            for (const book of books) {
                const title = book.title;
                const summary = this.reduceSummary(book.summaries[0].replaceAll('"', ""));
                const bookImg = book.formats['image/jpeg'];
                console.log(title, summary, bookImg);
                container.innerHTML += `<custom-card card-title="${title}" 
                card-summary="${summary}" 
                card-image="${bookImg}"></custom-card>`;
            }
        });
        this.shadow.appendChild(container);

    }
    reduceSummary(summary) {
       if (!summary) {
        return 'Nessuna descrizione disponibile';
    }
    const maxLength = 90;
    let words = summary.split(' ');
    let end = '';
    if (words.length > maxLength) {
        words = words.slice(0, maxLength);
        end = '...'
    }
    const newSummary = words.join(' ') + end;
    return newSummary;

}
}

customElements.define('custom-home', HomeComponent);